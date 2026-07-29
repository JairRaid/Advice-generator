export interface AdviceSlipResponse {
  slip: {
    id: number;
    advice: string;
  };
}

export const getRandomAdvice = async (): Promise<AdviceSlipResponse> => {
  const response = await fetch("https://api.adviceslip.com/advice");

  if (!response.ok) {
    if (response.status === 404) throw new Error("Advice not found");

    throw new Error("HTTP Error: " + response.status);
  }

  return response.json();
};
