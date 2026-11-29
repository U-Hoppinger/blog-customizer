import {
  backgroundColors,
  contentWidthArr,
  defaultArticleState,
  fontColors,
  fontFamilyOptions,
  fontSizeOptions,
} from '@/constants/articleProps';
import { clsx } from 'clsx';
import { useEffect, useRef, useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import type { ArticleStateType } from '@/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  onApply: (settings: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  onApply,
}: ArticleParamsFormProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);

  const [formState, setFormState] = useState<ArticleStateType>(defaultArticleState);

  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent): void => {
      if (!sidebarRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return (): void => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onApply(formState);
  };

  const handleReset = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setFormState(defaultArticleState);
    onApply(defaultArticleState);
  };

  return (
    <div ref={sidebarRef}>
      <ArrowButton isOpen={isOpen} onClick={() => setIsOpen((open) => !open)} />

      <aside
        className={clsx(styles.container, {
          [styles.container_open]: isOpen,
        })}
        aria-hidden={!isOpen}
      >
        <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
          <div className={styles.formControls}>
            <Text as="h2" size={31} weight={800} uppercase>
              Задайте параметры
            </Text>

            <Select
              title="Шрифт"
              selected={formState.fontFamilyOption}
              options={fontFamilyOptions}
              onChange={(fontFamilyOption) =>
                setFormState((previous) => ({
                  ...previous,
                  fontFamilyOption,
                }))
              }
            />

            <RadioGroup
              name="fontSize"
              title="Размер шрифта"
              selected={formState.fontSizeOption}
              options={fontSizeOptions}
              onChange={(fontSizeOption) =>
                setFormState((previous) => ({
                  ...previous,
                  fontSizeOption,
                }))
              }
            />

            <Select
              title="Цвет шрифта"
              selected={formState.fontColor}
              options={fontColors}
              onChange={(fontColor) =>
                setFormState((previous) => ({
                  ...previous,
                  fontColor,
                }))
              }
            />

            <Separator />

            <Select
              title="Цвет фона"
              selected={formState.backgroundColor}
              options={backgroundColors}
              onChange={(backgroundColor) =>
                setFormState((previous) => ({
                  ...previous,
                  backgroundColor,
                }))
              }
            />

            <Select
              title="Ширина контента"
              selected={formState.contentWidth}
              options={contentWidthArr}
              onChange={(contentWidth) =>
                setFormState((previous) => ({
                  ...previous,
                  contentWidth,
                }))
              }
            />
          </div>

          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
