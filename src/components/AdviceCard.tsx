import { useContext } from "react";
import "./AdviceCard.css";
import Button from "./Button";
import { AdviceContext } from "../context/AdviceContext";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { motion } from "framer-motion";

const AdviceCard = () => {
  const adviceContext = useContext(AdviceContext);

  if (!adviceContext) return null;

  const { advice, isLoading } = adviceContext || {};
  return (
    <article className="advice-card" aria-labelledby="advice-title">
      {isLoading && <Skeleton className="min-w-[7.5rem] min-h-[.8125rem]" />}

      {/* <!-- Header/Category --> */}
      {!isLoading && (
        <motion.h1
          id="advice-title"
          className="advice-number"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          ADVICE #{advice?.id}
        </motion.h1>
      )}

      {isLoading && (
        <motion.div className="flex flex-col gap-y-2.5 w-full mt-16 md:mt-24">
          <Skeleton className="h-6 max-w-[70%]" />
          <Skeleton className="h-6 max-w-[95%]" />
          <Skeleton className="h-6 max-w-[50%]" />
        </motion.div>
      )}

      {/* <!-- Advice Quote --> */}
      {!isLoading && (
        <motion.blockquote
          className="advice-text"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p>{`“${advice?.advice}”`}</p>
        </motion.blockquote>
      )}

      {/* <!-- Decorative Divider --> */}
      <div className="divider" role="separator" aria-hidden="true">
        <span className="pause-icon">
          <svg
            width="20"
            height="16"
            viewBox="0 0 20 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="6" height="16" rx="3" fill="#CEE3E9" />
            <rect x="14" width="6" height="16" rx="3" fill="#CEE3E9" />
          </svg>
        </span>
        <hr />
      </div>

      {/* <!-- Interactive Button --> */}

      <Button />
    </article>
  );
};

export default AdviceCard;
