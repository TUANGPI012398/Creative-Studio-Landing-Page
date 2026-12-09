import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function MotionBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Clear old children if re-rendering
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(2, 2);

    const vertexShader = `
      varying vec2 vUv;
      void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float u_time;
      uniform vec2 u_resolution;
      varying vec2 vUv;

      // Pseudo-random noise function
      float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
      }

      void main() {
          // Vertical stepped columns
          float cols = 12.0;
          float stepX = floor(vUv.x * cols) / cols;
          
          // Add time-based noise/grain
          float noise = random(vUv * u_time * 0.1) * 0.15;
          
          // Dither mapping based on columns
          float wave = sin(u_time * 0.4 + stepX * 8.0) * 0.5 + 0.5;
          float dither = random(vec2(stepX, vUv.y)) * 0.2;
          
          // Color definitions
          vec3 colorBlack = vec3(0.02, 0.02, 0.02);
          vec3 colorAccent = vec3(0.937, 0.137, 0.235); // #ef233c
          
          // Mixing logic with dither and noise perturbation
          float intensity = smoothstep(0.3, 0.8, wave + dither - noise);
          
          // Fade out towards the edges vertically
          float verticalFade = smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
          
          vec3 finalColor = mix(colorBlack, colorAccent, intensity * verticalFade * 0.6);
          
          // Subtle CRT scanline effect
          finalColor -= sin(vUv.y * u_resolution.y * 3.0) * 0.03;

          gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        u_time: { value: 0.0 },
        u_resolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) }
      }
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const startTime = performance.now();
    let animationFrameId: number;

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      material.uniforms.u_time.value = (performance.now() - startTime) / 1000;
      renderer.render(scene, camera);
    }

    animate();

    function handleResize() {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      if (width && height) {
        renderer.setSize(width, height);
        material.uniforms.u_resolution.value.set(width, height);
      }
    }

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      
      if (containerRef.current && containerRef.current.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />;
}