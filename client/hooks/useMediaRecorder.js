"use client";

import { useRef, useState } from "react";

export function useMediaRecorder({ video = false } = {}) {
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const [isRecording, setIsRecording] = useState(false);
  const [mediaBlob, setMediaBlob] = useState(null);
  const [stream, setStream] = useState(null);

  const startRecording = async () => {
    const constraints = video
      ? { audio: true, video: true }
      : { audio: true };

    const mediaStream =
      await navigator.mediaDevices.getUserMedia(constraints);

    setStream(mediaStream);
    chunksRef.current = [];

    const recorder = new MediaRecorder(mediaStream, {
      mimeType: "video/webm",
    });

    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, {
        type: video ? "video/webm" : "audio/webm",
      });
      setMediaBlob(blob);

      // stop camera + mic
      mediaStream.getTracks().forEach((t) => t.stop());
    };

    recorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const reset = () => {
    setMediaBlob(null);
  };

  return {
    startRecording,
    stopRecording,
    isRecording,
    mediaBlob,
    stream,
    reset,
  };
}
