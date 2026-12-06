import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProblemDetail } from '../apis/Apis';
import ProblemWorkspace, {
  type ProblemDetailData,
} from '../components/problem/ProblemWorkspace';

const CodeSubmitScreen = () => {
  const { id } = useParams();
  const [problemData, setProblemData] = useState<ProblemDetailData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    getProblemDetail(Number(id))
      .then((data) => {
        if (active && data && typeof data.title === 'string') {
          setProblemData(data);
        }
      })
      .catch((err) => console.log(err))
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <ProblemWorkspace
      problemId={id}
      problemData={problemData}
      isLoading={isLoading}
      defaultMobileTab="editor"
      mode="submit"
    />
  );
};

export default CodeSubmitScreen;