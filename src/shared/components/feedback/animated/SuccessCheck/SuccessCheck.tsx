import { useState } from 'react';
import Lottie from 'lottie-react';
import checkAnimationData from '@shared/animations/animation-check.json';
import { SuccessCheckProps } from './types';

const SuccessCheck = ({ onComplete, size = 100 }: SuccessCheckProps) => {
  const [playing, setPlaying] = useState(true);

  const handleComplete = () => {
    setPlaying(false);
    if (onComplete) onComplete();
  };

  return (
    <div style={{ width: size, height: size }}>
      <Lottie
        animationData={checkAnimationData}
        loop={false}
        autoplay={true}
        onComplete={handleComplete}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

export default SuccessCheck;