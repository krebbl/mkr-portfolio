import {getStoryblokApi} from "../lib/storyblok";
import {StoryblokStory} from "@storyblok/react/rsc";

export default async function Page() {
    const { data } = await fetchData();
    console.log(data.story)
    return <div className="home">
        <StoryblokStory story={data.story} />
    </div>
}

export async function fetchData() {
    const storyblokApi = getStoryblokApi();
    return await storyblokApi.get(`cdn/stories/home`, { version: 'draft' });
}