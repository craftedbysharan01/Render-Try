import { gsap, ScrollTrigger } from '../shared.jsx';
import { CustomEase } from 'gsap/CustomEase';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(CustomEase, Flip);
/* One easing family for the page, plus one fast UI curve in CSS. */
export const EASE = CustomEase.create('tele', '.22,1,.36,1');
export const REDUCED = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export { gsap, ScrollTrigger, Flip };
