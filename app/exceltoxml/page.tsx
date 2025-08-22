'use client'
import React, { useState } from 'react';
import UpDownWizard from '@/components/UpDownWizard/UpDownWizard';
import Navbar from '@/components/NavBar/Navbar'
import AceEditorComponent from '@/components/AceEditorComponent/AceEditorComponent';

const Page = () => {
  const [xmlData, setXmlData] = useState('');

  return (
    <div className="exceltoxml-container">
      <Navbar />
      <div className="exceltoxml-body">
        <div className="exceltoxml-body-left">
          <div className="exceltoxml-form">
            <UpDownWizard setXmlData={setXmlData} />
          </div>
        </div>
        <div className="exceltoxml-body-right">
          <AceEditorComponent xmlData={xmlData} />
        </div>
      </div>
    </div>
  );
};

export default Page;
