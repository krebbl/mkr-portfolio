import {getStoryblokApi} from "../lib/storyblok";
import {StoryblokStory} from "@storyblok/react/rsc";

export default async function Page({params}) {
    const { lang } = await params
    const { data } = await fetchData(lang || 'en');
    return <div className="home">
        <StoryblokStory story={data.story} />
    </div>
}

const VERSION = process.env.NEXT_PUBLIC_STORYBLOK_CONTENT_VERSION || 'published';

export async function fetchData(language) {
    const storyblokApi = getStoryblokApi();
    return await storyblokApi.get(`cdn/stories/home`, { version: VERSION, language: language });
}