import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProblemDetail } from '../apis/Apis';
import ProblemWorkspace, {
  type ProblemDetailData,
} from '../components/problem/ProblemWorkspace';

const ProblemDetail = () => {
  const { id } = useParams();
  const [problemData, setProblemData] = useState<ProblemDetailData | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['problemDetail', id],
    queryFn: () => getProblemDetail(Number(id)),
    staleTime: 300000,
  });

  useEffect(() => {
    if (data && typeof data.title === 'string') {
      setProblemData(data);
    }
  }, [data]);

  return (
    <ProblemWorkspace
      problemId={id}
      problemData={problemData}
      isLoading={isLoading}
      errorMessage={error ? `문제를 불러오지 못했습니다: ${error.message}` : null}
      defaultMobileTab="description"
      mode="detail"
    />
  );
};

export default ProblemDetail;