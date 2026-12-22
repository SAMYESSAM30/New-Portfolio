import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../motion/SectionHeading';
import './skills.css'
import Frontend from './Frontend'
import { Backend } from './Backend'
const Skills = () => {
    const { t } = useTranslation();

    return (
        <section className='skills section' id='skills'>
            <SectionHeading title={t("skills.title")} subtitle={t("skills.subtitle")} />
            <div className="skills__container container grid">

                <Frontend />
                <Backend />
            </div>
        </section>
    )
}

export default Skills;
