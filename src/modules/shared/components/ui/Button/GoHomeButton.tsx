import { Link } from 'react-router-dom';
import { useTranslations } from 'use-intl';
import cn from 'clsx';
import { Button } from './Button';
import type { FC } from 'react';

interface Props {
  className?: string;
}

export const GoHomeButton: FC<Props> = ({ className }) => {
  const t = useTranslations('misc');

  return (
    <Button
      as={Link}
      to="/home"
      className={cn(
        'text-buttons shadow-elements dark:bg-d-surface2 dark:hover:bg-d-icons hover:shadow-primary text-primary dark:text-d-white flex h-10 flex-[1_1_auto] items-center justify-center bg-white px-15 shadow-inner transition dark:shadow-none',
        className,
      )}
    >
      {t('goHome')}
    </Button>
  );
};
