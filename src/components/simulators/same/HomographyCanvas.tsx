import { useEffect, useRef } from 'react';
import { SameTestCase } from '../../../types/simulators';

interface HomographyCanvasProps {
  testCase: SameTestCase;
}

export function HomographyCanvas({ testCase }: HomographyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isAccepted = testCase.verdict === 'ACCEPTED';
    const lineColor = isAccepted ? 'rgba(5, 150, 105, 0.8)' : 'rgba(220, 38, 38, 0.75)';
    const pointColor = isAccepted ? '#059669' : '#DC2626';

    const boxWidth = 145;
    const boxHeight = 160;
    const leftX = 20;
    const rightX = canvas.width - boxWidth - 20;
    const topY = 22;

    // Draw Left and Right Box on warm paper
    ctx.strokeStyle = '#D5CDBD';
    ctx.lineWidth = 1.5;
    ctx.fillStyle = '#FFFFFF';

    ctx.strokeRect(leftX, topY, boxWidth, boxHeight);
    ctx.fillRect(leftX, topY, boxWidth, boxHeight);

    ctx.strokeRect(rightX, topY, boxWidth, boxHeight);
    ctx.fillRect(rightX, topY, boxWidth, boxHeight);

    // Box Header Labels
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#78716C';
    ctx.fillText('QUERY CROP (DINOv2)', leftX + 8, topY - 7);
    ctx.fillText('HNSW CANDIDATE MATCH', rightX + 8, topY - 7);

    // Draw Inlier Correspondence Lines
    ctx.lineWidth = isAccepted ? 2 : 1.2;
    ctx.strokeStyle = lineColor;

    testCase.inlierPairs.forEach(([qIdx, tIdx]) => {
      const qPt = testCase.queryKeypoints[qIdx];
      const tPt = testCase.targetKeypoints[tIdx];
      if (!qPt || !tPt) return;

      const qScreenX = leftX + (qPt[0] / 240) * boxWidth;
      const qScreenY = topY + (qPt[1] / 180) * boxHeight;

      const tScreenX = rightX + (tPt[0] / 240) * boxWidth;
      const tScreenY = topY + (tPt[1] / 180) * boxHeight;

      ctx.beginPath();
      ctx.moveTo(qScreenX, qScreenY);
      ctx.lineTo(tScreenX, tScreenY);
      ctx.stroke();

      // Keypoint dots
      ctx.fillStyle = pointColor;
      ctx.beginPath();
      ctx.arc(qScreenX, qScreenY, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(tScreenX, tScreenY, 3, 0, Math.PI * 2);
      ctx.fill();
    });

  }, [testCase]);

  return (
    <div className="w-full flex flex-col items-center justify-center p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] font-mono">
      <canvas
        ref={canvasRef}
        width={420}
        height={210}
        className="w-full max-w-[420px] h-[210px]"
      />
      <div className="flex items-center justify-between w-full text-xs text-[#78716C] pt-3 border-t border-[#E7E1D8]">
        <span>RANSAC Affine Consensus: <strong className="text-[#1C1917]">{testCase.ransacInliers} inliers</strong></span>
        <span className={testCase.verdict === 'ACCEPTED' ? 'text-[#059669] font-bold' : 'text-[#DC2626] font-bold'}>
          Verdict: {testCase.verdict}
        </span>
      </div>
    </div>
  );
}

export default HomographyCanvas;
