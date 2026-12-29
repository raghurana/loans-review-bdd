import type * as React from 'react';
import styles from './hero.module.css';
import type { HeroProps } from '../types.ts';

export const Hero: React.FC<HeroProps> = ({ children }) => <div className={styles.hero}>{children}</div>;
