import {StoryblokRichText} from "@storyblok/react";

export default function Hero({blok}) {
    return (
        <div className="w-full h-screen text-center">
            <div className="max-w-[1240px] w-full h-full mx-auto py-2 px-4 flex justify-center items-center">
                <div>
                    <p className='uppercase text-sm tracking-widest text-gray-600'>
                        {blok.tagline}
                    </p>
                    <h1 className='py-4 text-gray-700'>
                        <StoryblokRichText doc={blok.hello_text.content} />
                    </h1>
                    <p className='py-4 text-gray-600 md:max-w-[60%] m-auto text-lg'>
                        {blok.short_intro}
                    </p>
                    <div className={'py-6'}>
                        <a href={"#contact"}
                           className="px-6 py-3 text-base font-semibold text-sm bg-[#75BD50] text-white rounded-full shadow-sm">
                            {blok.contact_button_text}
                        </a>
                    </div>
                </div>

            </div>
        </div>
    )
}
