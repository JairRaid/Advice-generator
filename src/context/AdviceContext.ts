import {
  createContext,
  createElement,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getRandomAdvice } from "../services/api";

export interface Advice {
  id: number;
  advice: string;
}

export interface AdviceContextType {
  advice: Advice | null;
  isLoading: boolean;
  error: string | null;
  getAdvice: () => void;
}

export const AdviceContext = createContext<AdviceContextType | undefined>(
  undefined,
);

export const AdviceProvider = ({ children }: { children: ReactNode }) => {
  const [advice, setAdvice] = useState<Advice | null>((): Advice | null => {
    const adviceStr: string | null = localStorage.getItem("advice");

    if (adviceStr) return JSON.parse(adviceStr);

    return null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAdvice = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getRandomAdvice();
      setAdvice({ id: data.slip.id, advice: data.slip.advice });
      localStorage.setItem(
        "advice",
        JSON.stringify({ id: data.slip.id, advice: data.slip.advice }),
      );
    } catch (err: any) {
      setError("Unable to fetch advice" + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("advice")) getAdvice();
  }, []);
  return createElement(
    AdviceContext.Provider,
    { value: { advice, isLoading, error, getAdvice } },
    children,
  );
};
