"use client";
import { Refractor, registerLanguage } from "react-refractor";
import js from "refractor/javascript";
import ts from "refractor/typescript";
import python from "refractor/python";
import cpp from "refractor/cpp";
import go from "refractor/go";
import gomod from "refractor/go-module";
import bash from "refractor/bash";
import sql from "refractor/sql";
import tsx from "refractor/tsx";
import jsx from "refractor/jsx";
import markdown from "refractor/markdown";
import html from "refractor/markup";
import css from "refractor/css";
import yaml from "refractor/yaml";
import graphql from "refractor/graphql";
import json from "refractor/json";
import ino from "refractor/arduino";

registerLanguage(js);
registerLanguage(ts);
registerLanguage(python);
registerLanguage(cpp);
registerLanguage(go);
registerLanguage(gomod);
registerLanguage(bash);
registerLanguage(sql);
registerLanguage(tsx);
registerLanguage(jsx);
registerLanguage(markdown);
registerLanguage(html);
registerLanguage(css);
registerLanguage(yaml);
registerLanguage(graphql);
registerLanguage(json);
registerLanguage(ino);

import "./codeblock.css";

type codeTypes = {
  value: {
    code: string;
    language: string;
    filename?: string | null;
  };
};

export function CodeBlock({ value }: codeTypes) {
  return (
    <div className="code-block my-4 min-w-0 overflow-hidden rounded-lg border border-line bg-paper text-ink not-sm:mx-auto not-sm:max-w-[80vw]">
      <p className="border-b border-line px-4 py-2 text-sm font-medium">{value.filename ?? "Code snippet"}</p>
      <Refractor
        language={value.language ?? "tsx"}
        value={value.code}
        className="overflow-x-auto px-4 py-4 text-sm tracking-normal focus-visible:-outline-offset-3"
      />
    </div>
  );
}
