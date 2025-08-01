import React, { useState } from 'react'
import Editor from 'react-simple-wysiwyg';

export default function TextEditor() {
   const [html, setHtml] = useState('my <b>HTML</b>');
  
   function onChange(e) {
     setHtml(e.target.value);
   }
  return (
    <div>
           <Editor value={html} onChange={onChange} />

    </div>
  )
}
