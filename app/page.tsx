'use client';

import {useScrollSpy} from './hooks/useScrollSpy';
import {Header} from "@/components/Header";
import {Hero} from "@/components/Hero";
import {ValueProps} from "@/components/ValueProps";
import {ParentExperience} from "@/components/ParentExperience";
import {ChildSkills} from "@/components/ChildSkills";
import {Ecosystem} from "@/components/Ecosystem";
import {FinalCta} from "@/components/FinalCta";
import {Footer} from "@/components/Footer";
import {SectionWave} from "@/components/SectionWave";

const SECTION_IDS = [
    "propuesta",
    "experiencia",
    "habilidades",
    "ecosistema",
] as const;

export default function Home() {
    const activeSection = useScrollSpy([...SECTION_IDS]);

    return (
        <div className="relative min-h-screen bg-background select-none">
            <Header activeSection={activeSection}/>
            <main>
                <Hero/>
                <ValueProps/>
                <ParentExperience/>
                <ChildSkills/>
                <Ecosystem/>
                <SectionWave/>
                <FinalCta/>
            </main>
            <Footer/>
        </div>
    );
}
