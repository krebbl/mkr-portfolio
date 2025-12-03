import {StoryblokRichText} from "@storyblok/react";

export default function Contact({blok}) {
    console.log(blok)
    return (<div className="max-w-[1024px] w-full mx-auto py-10 px-4">
        <a name={"contact"} />
        <div className={`full-w mx-auto py-10 md:grid md:grid-cols-2 md:gap-10 items-center text-center`}>
            <div>
                <h3 className='text-gray-700'>
                    <StoryblokRichText doc={blok.text.content} />
                </h3>
            </div>
            <div className="py-10">
                <a href={blok.linkedIn} className="inline-block px-6 py-3 text-lg font-semibold text-lg bg-[#4098D1] text-white rounded-full shadow-sm">My LinkedIn</a>
            </div>
        </div>
    </div>)
}
