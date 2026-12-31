type blockquoteType = {
  value: {
    quote: string;
  };
};

type calloutType = {
  value: {
    text: string;
    icon: string;
  };
};

export function BlockQuoteComponent({ value }: blockquoteType) {
  return (
    <blockquote className="relative my-8 pl-9 text-[1.375rem] leading-normal font-semibold text-pretty before:absolute before:left-0 before:top-1 before:text-6xl before:leading-none before:text-leaf before:content-['“']">
      {value.quote}
    </blockquote>
  );
}

export function CalloutComponent({ value }: calloutType) {
  return (
    <div className="my-7 flex items-start gap-3 rounded-lg bg-paper px-5 py-4 leading-relaxed">
      {value.icon && (
        <span aria-hidden className="text-2xl leading-tight">
          {value.icon}
        </span>
      )}
      <span>{value.text}</span>
    </div>
  );
}
