import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
	type OptionType,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';
import { FormEvent, useEffect, useRef, useState } from 'react';

type ArticleParamsFormProps = {
	formArticleState: ArticleStateType;
	setFormArticleState: (value: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
	formArticleState,
	setFormArticleState,
}: ArticleParamsFormProps) => {
	const rootRef = useRef<HTMLDivElement>(null);
	const [formState, setFormState] =
		useState<ArticleStateType>(formArticleState);
	const [formIsOpen, setFormIsOpen] = useState(false);

	const formToggle = () => {
		setFormIsOpen((prev) => !prev);
	};

	const handleSelect = (key: keyof ArticleStateType, value: OptionType) => {
		setFormState((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const clearForm = () => {
		setFormState(defaultArticleState);
		setFormArticleState(defaultArticleState);
	};

	const applyForm = (e: FormEvent) => {
		e.preventDefault();
		setFormArticleState(formState);
	};

	useEffect(() => {
		if (!formIsOpen) {
			return;
		}

		const handleClickOutside = (event: MouseEvent) => {
			if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
				setFormIsOpen(false);
			}
		};

		document.addEventListener('click', handleClickOutside);
		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	}, [formIsOpen, rootRef]);

	return (
		<div ref={rootRef}>
			<ArrowButton isOpen={formIsOpen} onClick={formToggle} />
			<aside
				className={clsx(styles.container, {
					[styles.container_open]: formIsOpen,
				})}>
				<form className={styles.form} onSubmit={applyForm} onReset={clearForm}>
					<Text size={31} weight={800} uppercase>
						Задайте параметры
					</Text>
					<Select
						title='Шрифт'
						selected={formState.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(value) => handleSelect('fontFamilyOption', value)}
					/>
					<RadioGroup
						title='Размер шрифта'
						name='font-size'
						options={fontSizeOptions}
						selected={formState.fontSizeOption}
						onChange={(value) => handleSelect('fontSizeOption', value)}
					/>
					<Select
						title='Цвет шрифта'
						selected={formState.fontColor}
						options={fontColors}
						onChange={(value) => handleSelect('fontColor', value)}
					/>

					<Separator />

					<Select
						title='Цвет фона'
						selected={formState.backgroundColor}
						options={backgroundColors}
						onChange={(value) => handleSelect('backgroundColor', value)}
					/>
					<Select
						title='Ширина контента'
						selected={formState.contentWidth}
						options={contentWidthArr}
						onChange={(value) => handleSelect('contentWidth', value)}
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</div>
	);
};
