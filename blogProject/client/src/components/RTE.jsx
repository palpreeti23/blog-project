import React from "react";
import { Controller } from "react-hook-form";
import { Editor } from "@tinymce/tinymce-react";

function RTE({ name, label, control }) {
  return (
    <div>
      {label && (
        <label className={`block text-sm font-medium text-slate-700 text-left mb-1 mt-2 capitalize`}>{label}</label>
      )}
      <Controller
        name={name || "content"}
        control={control}
        render={({ field: { value, onChange } }) => (
          <Editor
            apiKey="2xnm8r8h1xqceuzzcifleksvhm15m396bjb80nb9m8rxseft"
            value={value}
            init={{
              menubar: true,
              height: 400,
              plugins: [
                "advlist",
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "help",
                "wordcount",
              ],
              toolbar:
                "undo redo | bold italic underline | \
       alignleft aligncenter alignright alignjustify | \
       bullist numlist | link image media | \
       codesample emoticons | searchreplace | fullscreen | help",
              content_style: "body { font-family:Helvetica,Arial,sans-serif }",
            }}
            onEditorChange={(content) => {
              onChange(content);
            }}
          />
        )}
      />
    </div>
  );
}

export default RTE;
