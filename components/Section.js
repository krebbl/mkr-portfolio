import {StoryblokServerComponent} from "@storyblok/react/rsc";


export default function Section({blok}) {
    console.log(blok)
    return (<div
        className="max-w-[1240px] w-full mx-auto px-4 py-20">
        <a name="projects"/>

        <div className='text-center'>
            <div className='uppercase text-sm tracking-widest text-gray-600'>
                {blok.subtitle}
            </div>
            <h2 className='py-4 text-gray-700'>
                {blok.title}
            </h2>
        </div>
        <div>
            {blok.items?.map((nestedBlok) => (
                <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
            ))}
        </div>
    </div>)
}