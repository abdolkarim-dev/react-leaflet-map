import React from "react";
import { Form } from "react-bootstrap";
import { FaMapLocation } from "react-icons/fa6";

export default function Navgan(props) {
  const getNameNav = (name) => {
    props.onClick(name.trim()); // همیشه متن تمیز (بدون فاصله) ارسال میشه
  };

  return (
    <div className="cursor-hand mt-4 d-flex align-items-center justify-content-start">
      <Form.Check
        type="checkbox"
        id="autoSizingCheck"
        label=""
        reverse
      />
      <div className="flexItem">
        <div className="right-section-navgan">
          <FaMapLocation />
        </div>
        <div onClick={() => getNameNav(props.name)} className="left-section">
          <h6>{props.name.trim()}</h6>
          <p>
            دستگاه موجود <span className="float-end">{props.device}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
