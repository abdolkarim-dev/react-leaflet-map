import React from "react";
import { Form } from "react-bootstrap";
import { FaMapLocation } from "react-icons/fa6";
export default function Group(props) {

const getNameGroup= (name)=>{
  props.onClick(name)
}


  return (
    <>
      <div className="cursor-hand mt-4 d-flex align-items-center justify-content-start">
        <Form.Check
          type="checkbox"       
          id="autoSizingCheck"
          className=" "
          label=" "
          reverse
        />
        <div className="flexItem">
          <div className="right-section-navgan">
            <FaMapLocation />
          </div>
          <div onClick={()=> getNameGroup(props.name)}   className="left-section">
            <h6> {props.name} </h6>
            <p>
              دستگاه موجود <span className="float-end">{props.device} </span>
            </p>
          </div>
        </div>
      </div>

 
    </>
  );
}
