import { lazy, Suspense } from 'react';
import checkAnimationData from '@shared/animations/animation-check.json';
import { SuccessCheckProps } from './types';

// lottie-web só baixa quando o check aparece; o wrapper já reserva o tamanho.
const Lottie = lazy(() => import('lottie-react'));

const SuccessCheck = ({ onComplete, size = 100 }: SuccessCheckProps) => {
  const handleComplete = () => {
    if (onComplete) onComplete();
  };

  return (
    <div style={{ width: size, height: size }}>
      <Suspense fallback={null}>
        <Lottie
          animationData={checkAnimationData}
          loop={false}
          autoplay={true}
          onComplete={handleComplete}
          style={{ width: '100%', height: '100%' }}
        />
      </Suspense>
    </div>
  );
}

export default SuccessCheck;