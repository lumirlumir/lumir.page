/**
 * @fileoverview Test for `use-speech-recognition.ts`
 */

// --------------------------------------------------------------------------------
// Import
// --------------------------------------------------------------------------------

import { afterEach, assert, beforeEach, describe, it, vi } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import { useSpeechRecognition } from './use-speech-recognition.js';

// --------------------------------------------------------------------------------
// Test
// --------------------------------------------------------------------------------

describe('use-speech-recognition', () => {
  // eslint-disable-next-line typescript/no-explicit-any -- Needed for mocking.
  let speechRecognition: any;

  beforeEach(() => {
    speechRecognition = {
      abort: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      onresult: vi.fn(),
      onstart: vi.fn(),
    };

    function createSpeechRecognition() {
      return speechRecognition;
    }

    vi.stubGlobal('SpeechRecognition', createSpeechRecognition);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('default return value should contain the idle speech recognition state', async () => {
    const { result } = await renderHook(() => useSpeechRecognition());

    const {
      isSupported,
      listening,
      transcript,
      error,
      abortListening,
      resetTranscript,
      toggleListening,
    } = result.current;

    assert.strictEqual(isSupported, true);
    assert.strictEqual(listening, false);
    assert.strictEqual(transcript, '');
    assert.strictEqual(error, null);
    assert.strictEqual(typeof abortListening, 'function');
    assert.strictEqual(typeof resetTranscript, 'function');
    assert.strictEqual(typeof toggleListening, 'function');
  });

  it('options should be applied to the speech recognition instance', async () => {
    await renderHook(() => useSpeechRecognition({ continuous: true, lang: 'ko-KR' }));

    assert.strictEqual(speechRecognition.continuous, true);
    assert.strictEqual(speechRecognition.lang, 'ko-KR');
  });

  it('`listening` should reflect the `start` and `end` events', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    const { listening: firstListening } = result.current;

    assert.strictEqual(firstListening, false);

    await act(async () => {
      speechRecognition.onstart();
    });

    const { listening: secondListening } = result.current;

    assert.strictEqual(secondListening, true);

    await act(async () => {
      speechRecognition.onend();
    });

    const { listening: thirdListening } = result.current;

    assert.strictEqual(thirdListening, false);
  });

  it('`resetTranscript` should clear the accumulated transcript', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    await act(async () => {
      speechRecognition.onresult({
        resultIndex: 0,
        results: [{ 0: { transcript: 'Hello' }, isFinal: true }],
      });
    });

    const { transcript: firstTranscript } = result.current;

    assert.strictEqual(firstTranscript, 'Hello');

    await act(async () => {
      result.current.resetTranscript();
    });

    const { transcript: secondTranscript } = result.current;

    assert.strictEqual(secondTranscript, '');
  });

  it('`listening` should reset when an option changes during recognition', async () => {
    const { act, rerender, result } = await renderHook(
      (props?: { continuous: boolean }) => useSpeechRecognition(props),
      { initialProps: { continuous: true } },
    );

    const { listening: firstListening } = result.current;

    assert.strictEqual(firstListening, false);

    await act(async () => {
      speechRecognition.onstart();
    });

    const { listening: secondListening } = result.current;

    assert.strictEqual(secondListening, true);

    await rerender({ continuous: false });

    const { listening: thirdListening } = result.current;

    assert.strictEqual(thirdListening, false);

    await act(async () => {
      result.current.toggleListening();
    });

    assert.strictEqual(speechRecognition.start.mock.calls.length, 1);
  });

  it('recognition should be aborted without requesting a result when an option changes', async () => {
    const { act, rerender, result } = await renderHook(
      (props?: { continuous: boolean }) => useSpeechRecognition(props),
      { initialProps: { continuous: true } },
    );

    const { toggleListening } = result.current;

    await act(async () => {
      toggleListening();
      speechRecognition.onstart();
    });

    await rerender({ continuous: false });

    assert.strictEqual(speechRecognition.abort.mock.calls.length, 1);
    assert.strictEqual(speechRecognition.stop.mock.calls.length, 0);
  });

  it('`transcript` should not prepend a space to the first recognition result', async () => {
    const helloResult = { 0: { transcript: 'Hello' }, isFinal: true };
    const worldResult = { 0: { transcript: ' world' }, isFinal: true };

    const { act, result } = await renderHook(() => useSpeechRecognition());

    const { transcript: firstTranscript } = result.current;

    assert.strictEqual(firstTranscript, '');

    await act(async () => {
      speechRecognition.onresult({
        resultIndex: 0,
        results: [helloResult],
      });
    });

    const { transcript: secondTranscript } = result.current;

    assert.strictEqual(secondTranscript, 'Hello');

    await act(async () => {
      speechRecognition.onresult({
        resultIndex: 1,
        results: [helloResult, worldResult],
      });
    });

    const { transcript: thirdTranscript } = result.current;

    assert.strictEqual(thirdTranscript, 'Hello world');
  });

  it('`transcript` should append only the final version of an interim result', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    await act(async () => {
      speechRecognition.onresult({
        resultIndex: 0,
        results: [{ 0: { transcript: '안' }, isFinal: false }],
      });
      speechRecognition.onresult({
        resultIndex: 0,
        results: [{ 0: { transcript: '안녕' }, isFinal: false }],
      });
    });

    const { transcript: firstTranscript } = result.current;

    assert.strictEqual(firstTranscript, '');

    await act(async () => {
      speechRecognition.onresult({
        resultIndex: 0,
        results: [{ 0: { transcript: '안녕하세요' }, isFinal: true }],
      });
    });

    const { transcript: secondTranscript } = result.current;

    assert.strictEqual(secondTranscript, '안녕하세요');
  });

  it('`transcript` should not duplicate a final result when an interim result is removed', async () => {
    const finalResult = { 0: { transcript: 'Hello' }, isFinal: true };
    const interimResult = { 0: { transcript: ' world' }, isFinal: false };

    const { act, result } = await renderHook(() => useSpeechRecognition());

    await act(async () => {
      speechRecognition.onresult({ resultIndex: 0, results: [finalResult] });
      speechRecognition.onresult({
        resultIndex: 1,
        results: [finalResult, interimResult],
      });
      speechRecognition.onresult({ resultIndex: 1, results: [finalResult] });
    });

    const { transcript } = result.current;

    assert.strictEqual(transcript, 'Hello');
  });

  it('`abortListening` should cancel active recognition', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    await act(async () => {
      result.current.toggleListening();
      speechRecognition.onstart();
    });
    assert.isTrue(result.current.listening);

    await act(async () => {
      result.current.abortListening();
      speechRecognition.onend();
    });

    assert.strictEqual(speechRecognition.abort.mock.calls.length, 1);
    assert.strictEqual(speechRecognition.stop.mock.calls.length, 0);
    assert.isFalse(result.current.listening);
  });

  it('`start` should be called only once while the start event is pending', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    const { toggleListening } = result.current;

    await act(async () => {
      toggleListening();
      toggleListening();
      toggleListening();
    });

    assert.strictEqual(speechRecognition.start.mock.calls.length, 1);
  });

  it('an earlier `toggleListening` callback should stop the current recognition', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    const { toggleListening } = result.current;

    await act(async () => {
      toggleListening();
      speechRecognition.onstart();
    });

    await act(async () => {
      toggleListening();
    });

    assert.strictEqual(speechRecognition.start.mock.calls.length, 1);
    assert.strictEqual(speechRecognition.stop.mock.calls.length, 1);
  });

  it('an earlier `toggleListening` callback should start a new recognition after the current recognition ends', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    await act(async () => {
      result.current.toggleListening();
      speechRecognition.onstart();
    });

    const { toggleListening } = result.current;

    await act(async () => {
      speechRecognition.onend();
    });

    await act(async () => {
      toggleListening();
    });

    assert.strictEqual(speechRecognition.start.mock.calls.length, 2);
    assert.strictEqual(speechRecognition.stop.mock.calls.length, 0);
  });

  it('`start` should not be called between the `error` and `end` events', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    const { toggleListening } = result.current;

    await act(async () => {
      toggleListening();
      speechRecognition.onstart();
      speechRecognition.onerror({ error: 'network' });
      toggleListening();
    });

    assert.strictEqual(speechRecognition.start.mock.calls.length, 1);

    await act(async () => {
      speechRecognition.onend();
      toggleListening();
    });

    assert.strictEqual(speechRecognition.start.mock.calls.length, 2);
  });

  it('`start` should be called after the `end` event even if an `error` event follows', async () => {
    const { act, result } = await renderHook(() => useSpeechRecognition());

    const { toggleListening } = result.current;

    await act(async () => {
      toggleListening();
      speechRecognition.onstart();
      speechRecognition.onend();
      speechRecognition.onerror({ error: 'network' });
      toggleListening();
    });

    assert.strictEqual(speechRecognition.start.mock.calls.length, 2);
  });

  it('`isSupported` should be false when speech recognition is unavailable', async () => {
    vi.stubGlobal('SpeechRecognition', undefined);
    vi.stubGlobal('webkitSpeechRecognition', undefined);

    const { result } = await renderHook(() => useSpeechRecognition());

    const { isSupported } = result.current;

    assert.strictEqual(isSupported, false);
  });

  it('`error` should expose the latest speech recognition error', async () => {
    const recognitionError = { error: 'network' };

    const { act, result } = await renderHook(() => useSpeechRecognition());

    const { isSupported, error: firstError } = result.current;

    assert.strictEqual(isSupported, true);
    assert.strictEqual(firstError, null);

    await act(async () => {
      speechRecognition.onerror(recognitionError);
    });

    const { error: secondError } = result.current;

    assert.strictEqual(secondError, recognitionError);

    await act(async () => {
      speechRecognition.onend();
      result.current.toggleListening();
    });

    const { error: thirdError } = result.current;

    assert.strictEqual(thirdError, null);
  });
});
