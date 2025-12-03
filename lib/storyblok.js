import { apiPlugin, storyblokInit } from '@storyblok/react/rsc';
import Page from "../components/Page";
import Hero from "../components/Hero";
import Project from "../components/Project";
import Section from "../components/Section";
import AboutMe from "../components/AboutMe";
import Contact from "../components/Contact";

export const getStoryblokApi = storyblokInit({
    accessToken: process.env.NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN,
    use: [apiPlugin],
    apiOptions: {
        region: 'eu',
    },
    components: {
        page: Page,
        hero: Hero,
        project: Project,
        section: Section,
        aboutMe: AboutMe,
        contact: Contact
    }
});