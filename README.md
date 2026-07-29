# Frontend Mentor - advice generator app

This is a solution to the [Advice generator app](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Your users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Generate a new piece of advice by clicking the dice icon

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: https://github.com/JairRaid/Advice-generator
- Live Site URL: https://jairraid.github.io/Advice-generator/

## My process

### Built with

- Semantic HTML5 markup
- React
- Tailwind
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

I learned to:

- Code in Typescript even if it is not obvious to me to use type annotations
- Use [react-loading-skeleton](https://www.npmjs.com/package/react-loading-skeleton) to display loading skeleton while advice content is still loading:
  - Import loading skeleton UI component and default styling

  ```tsx
  import Skeleton from "react-loading-skeleton";
  import "react-loading-skeleton/dist/skeleton.css";
  ```

  - Add skeleton component

  ```html
  <motion.div className="flex flex-col gap-y-2.5 w-full mt-16 md:mt-24">
    <Skeleton className="h-6 max-w-[70%]" />
    <Skeleton className="h-6 max-w-[95%]" />
    <Skeleton className="h-6 max-w-[50%]" />
  </motion.div>
  ```

  - Theme provider for skeleton loader colors
    ```tsx
    <SkeletonTheme baseColor="#202733" highlightColor="#4F5D74">
    ```

- Use [framer-motion](https://www.npmjs.com/package/framer-motion)

```tsx
import { motion } from "framer-motion";

export const FadeInCard = () => {
  return (
    // Simple fade-in and slide-up animation
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Initial state (hidden & shifted down)
      animate={{ opacity: 1, y: 0 }} // Target state (visible & at normal position)
      transition={{ duration: 0.5 }} // Animation speed (0.5 seconds)
    >
      <h2>Animated Title</h2>
    </motion.div>
  );
};
```

## Author

- Email: rakotonirainyriija@gmail.com
- Facebook: https://web.facebook.com/jair.rakoto.3/
