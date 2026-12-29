import type { ComponentType, SVGProps } from "react";
import { ExtendedLink as Link } from "../commons/extendlink";
import { textLink } from "../commons/link-styles";
import { GitHub, LinkedIn, Twitter, WeChat } from "../commons/icons";

const channels: {
  name: string;
  handle: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}[] = [
  { name: "GitHub", handle: "debertjamie", href: "https://github.com/debertjamie", Icon: GitHub },
  { name: "LinkedIn", handle: "in/debertjamie", href: "https://linkedin.com/in/debertjamie", Icon: LinkedIn },
  { name: "Twitter", handle: "@debertjamie", href: "https://twitter.com/debertjamie", Icon: Twitter },
  { name: "WeChat", handle: "", href: "/wechat", Icon: WeChat },
];

// Name and handle, so people know which account they are opening before they click.
export function Grid({ title, wechatHandle }: { title: string; wechatHandle: string }) {
  return (
    <section>
      <h2 className="mb-7 text-[clamp(1.875rem,3.4vw,2.875rem)] leading-tight font-semibold tracking-[-0.022em]">{title}</h2>
      <ul>
        {channels.map(({ name, handle, href, Icon }) => (
          <li key={name} className="flex items-center gap-4.5 border-t-2 border-line py-3">
            <Icon className="size-7 shrink-0" aria-hidden />
            <div>
              <Link href={href} className={`${textLink} text-[1.375rem]`}>
                {name}
              </Link>
              <p className="-mt-1 text-soft">{handle || wechatHandle}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
