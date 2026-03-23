import React, { useEffect, useRef, useState } from 'react';

export default function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [ascii, setAscii] = useState("");

  const chars = "@#S%?*+;:,. "; // To'qdan ochga qarab simvollar

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: { width: 80, height: 60 } })
      .then(stream => {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      });

    const interval = setInterval(() => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0, 80, 60);
      
      const pixels = ctx.getImageData(0, 0, 80, 60).data;
      let asciiFrame = "";

      for (let y = 0; y < 60; y++) {
        for (let x = 0; x < 80; x++) {
          const i = (y * 80 + x) * 4;
          const avg = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
          const charIndex = Math.floor((avg / 255) * (chars.length - 1));
          asciiFrame