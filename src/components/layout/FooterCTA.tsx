'use client';

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { CornerDownLeft } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import { AppIconModel } from '@/components/3d/AppIconModel';
import { siteConfig } from '@/data/siteConfig';

const DESKTOP_QUERY = '(min-width: 768px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeMediaQuery(query: string, callback: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

const subscribeDesktop = (callback: () => void) =>
  subscribeMediaQuery(DESKTOP_QUERY, callback);
const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches;

const subscribeReducedMotion = (callback: () => void) =>
  subscribeMediaQuery(REDUCED_MOTION_QUERY, callback);
const getReducedMotionSnapshot = () =>
  window.matchMedia(REDUCED_MOTION_QUERY).matches;

const getServerSnapshot = () => false;

export function FooterCTA() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerSnapshot
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (!isDesktop || isNearViewport) return;
    const node = ctaRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isDesktop, isNearViewport]);

  return (
    <div
      ref={ctaRef}
      className="relative w-full rounded-2xl md:rounded-3xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#121214] overflow-hidden p-6 md:p-12 transition-colors duration-300"
    >
      {/* 3D App Icon mounted only on desktop when near viewport */}
      {isDesktop && (
        <div className="absolute right-6 xl:right-12 flex top-1/2 -translate-y-1/2 items-center justify-center pointer-events-auto">
          {prefersReducedMotion ? (
            <Image
              src="/images/app-icon.svg"
              alt="Stable Channels"
              width={240}
              height={240}
              className="w-52 h-52 xl:w-60 xl:h-60 object-contain drop-shadow-2xl"
            />
          ) : (
            isNearViewport && (
              <AppIconModel className="w-52 h-52 xl:w-60 xl:h-60 drop-shadow-2xl" />
            )
          )}
        </div>
      )}

      <div className="relative z-10 flex flex-col items-start justify-center max-w-xl">
        <h3 className="tracking-tight font-bold text-2xl md:text-4xl text-left text-zinc-900 dark:text-white">
          Ready to experience{' '}
          <span className="text-[#F7931A]">dollar stability</span> on Bitcoin?
        </h3>
        <p className="text-base pt-4 text-zinc-600 dark:text-[#86868b] text-left leading-relaxed">
          Keep part of your balance targeting a steady dollar value, in a wallet
          only you control. Install from Google Play, or build from source.
        </p>

        <motion.div
          className="w-full flex flex-row gap-3 sm:gap-4 flex-wrap items-center mt-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
        >
          <Link
            className="w-full sm:w-auto h-12 text-black font-bold inline-flex items-center justify-center rounded-full px-6 text-sm bg-[#F7931A] hover:bg-[#E08213] transition-colors duration-200 group gap-2"
            href={siteConfig.googlePlayUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Get it on Google Play</span>
            <CornerDownLeft className="size-4" />
          </Link>
          <Link
            className="w-full sm:w-auto h-12 text-zinc-900 dark:text-white border border-zinc-300 dark:border-white/[0.15] bg-white dark:bg-black/60 hover:border-[#F7931A] hover:text-[#F7931A] dark:hover:text-[#F7931A] inline-flex items-center justify-center rounded-full px-6 text-sm font-medium transition-colors duration-200 group gap-2"
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <GithubIcon className="size-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
