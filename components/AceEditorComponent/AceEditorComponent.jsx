import React from 'react';
import AceEditor from "react-ace";
import "ace-builds/src-noconflict/mode-xml";
import "ace-builds/src-noconflict/theme-kuroir";
import "ace-builds/src-noconflict/theme-cloud9_day";
import "ace-builds/src-noconflict/ext-language_tools";

const AceEditorComponent = ({ xmlData }) => {
  return (
    <AceEditor
      width="90%"
      height="95%"
      mode="xml"
      theme="cloud9_day"
      name="xmlEditor"
      editorProps={{ $blockScrolling: true }}
      highlightActiveLine={true}
      showPrintMargin={false}
      showGutter={true}
      setOptions={{
        enableBasicAutocompletion: false,
        enableLiveAutocompletion: false,
        enableSnippets: false,
        showLineNumbers: true,
        tabSize: 2,
      }}
      value={xmlData} // Aquí se establece el valor del editor
      readOnly={false} // Solo lectura
    />
  );
};

export default AceEditorComponent;
