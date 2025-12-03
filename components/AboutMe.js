import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faCircleCheck} from '@fortawesome/free-solid-svg-icons'
import Image from "next/image";
import {StoryblokRichText} from "@storyblok/react";

export default function AboutMe({blok}) {
    const technologies = blok.technologies.split(",")
    return (<div className="max-w-[1240px] w-full mx-auto py-10 px-4 about-me">
        <a name="about"/>
        <div className={`full-w mx-auto py-20 md:grid md:grid-cols-2 gap-10`}>
            <div className={`text-center`}
                 style={{lineHeight: 0}}>
                <div className='shadow inline-block rounded-full overflow-hidden	'>
                    <Image src={'/me.png'} width={320} height={320}
                           style={{objectFit:"cover", width: "320px", height: "320px"}}
                           objectPosition={'top center'}alt={'Me'}/>
                </div>
            </div>
            <div className='md:text-left text-center'>
                <h2 className='py-4 text-gray-700'>
                    <StoryblokRichText doc={blok.title.content} />
                </h2>
                <StoryblokRichText doc={blok.text.content} />
                <ul className='columns-2 text-left mx-auto max-w-[420px] md:max-w-none mt-4'>
                    {technologies.map((name) => (
                        <li key={name} className='leading-relaxed flex items-start'>
                            <FontAwesomeIcon icon={faCircleCheck} color={"#C91041"} className="mt-1 max-h-[1em]"/>
                            <span className="ml-2">{name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>)
}
