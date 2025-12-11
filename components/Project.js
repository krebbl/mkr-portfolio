import Image from "next/image";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCircleCheck} from '@fortawesome/free-solid-svg-icons'
import {StoryblokRichText} from "@storyblok/react";

export default function Project({
                     blok
                 }) {
    const {title,
        description,
        technologies,
        previewImage,
        company,
        companyLink,
        demoLink,
        creationTime,
        alignment} = blok;
    const alignmentClass = alignment === 'left' ? 'order-1' : '';
    const companyText = companyLink ?
        <a href={companyLink.url} className={""}>@{company}</a> : `@${company}`;
    return (<div className={`full-w mx-auto py-20 md:grid md:grid-cols-2 gap-10`}>
        <div className={`text-center ${alignmentClass} pb-10`}
             style={{lineHeight: 0}}>
            <div className='shadow-xl inline-block'>
                <Image src={previewImage.filename} width={500}
                       alt={title}
                       objectFit={'cover'} objectPosition={'top left'}
                       height={300}/>
            </div>
        </div>
        <div className='leading-relaxed text-center md:text-left'>
            <div className='mb-5'>
                <h3>{title}</h3>
                <span className={'text-gray-500 font-bold'}>
                    {companyText}
                    {creationTime ? <span> ({creationTime})</span> : null}
                </span>
            </div>
            <div className={'mb-5'}>
                <StoryblokRichText doc={description.content} />
            </div>
            {demoLink ? <p className='mb-6'>
                <a href={demoLink} className='font-bold text-gray-600'>🔗 See more
                    here</a>
            </p> : null}
            <ul className='columns-2 text-left mx-auto max-w-[420px] md:max-w-none'>
                {(technologies || '').split(',').map((name) => (
                    <li key={name} className='leading-relaxed flex items-start'>
                        <FontAwesomeIcon icon={faCircleCheck} color={"#C91041"}
                                         className={"mr-2 mt-1 max-h-[1em]"}/>
                        {name}
                    </li>
                ))}
            </ul>
        </div>
    </div>)
}