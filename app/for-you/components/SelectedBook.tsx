import Image from "next/image";
import { BsFillPlayFill } from "react-icons/bs"
import Link from "next/link";

type SelectedBookProps = {
  title: string;
  subTitle: string;
  author: string;
  imageLink: string;
  audioLink: string;
  subscriptionRequired: boolean;
}

export default function SelectedBook({
  title,
  subTitle,
  author,
  imageLink,
  audioLink,
  subscriptionRequired
}: SelectedBookProps) {
  return (
    <article>
      <h2 className="mb-4 text-xl font-bold text-[#032b41]">Selected just for you</h2>
      <Link href={`/book/${encodeURIComponent(title)}`} className="flex w-full flex-col gap-6 rounded bg-[#fbefd6] p-4 min-[769px]:w-170.25 min-[769px]:flex-row min-[769px]:items-center min-[769px]:gap-6 min-[769px]:p-6 min-[769px]:h-47">
        <p className="text-sm leading-[normal] text-[#032b41] min-[769px]:w-58.5 min-[769px]:shrink-0 min-[769px]:text-base">{subTitle}</p>
        <div className="hidden h-35 w-px bg-[#bac8ce] min-[769px]:block" />
        <div className="flex items-start gap-4">
          <Image
            src={imageLink}
            alt={title}
            width={172}
            height={172}
            className="h-35 w-35 shrink-0 object-contain"
          />
          <div className="w-48.5">
            <h3 className="mb-2 text-base font-semibold text-[#032b41]">{title}</h3>
            <p className="mb-4 text-sm text-[#394547]">{author}</p>
            <div className="flex items-center gap-2 text-sm font-medium text-[#032b41]"><span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white"><BsFillPlayFill className="h-full w-full p-1 pl-1.5" /></span><span>3 mins 23 secs</span></div>
          </div>
        </div>
      </Link>
    </article>
  );
}