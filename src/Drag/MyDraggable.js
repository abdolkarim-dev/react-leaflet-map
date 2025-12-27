import Draggable from "react-draggable";
import { useEffect, useRef, useState } from "react";
import { Tab, Form, Tabs, InputGroup, FormControl } from "react-bootstrap";
import { FaMobileAlt } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FaMapLocation } from "react-icons/fa6";
import Navgan from "./Navgan";
import Group from "./Group";
import "./Drag.css";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { dataNavgan } from "./DataNangan";
import { dataGroup } from "./DataGroup";
import { Breadcrumb } from "antd";
import { HomeOutlined, FileTextOutlined } from "@ant-design/icons";



export default function MoveWindows() {
  const [nameNavgan, setNameNavgan] = useState("");
  const [namegroup, setNameGroup] = useState("");
  const [activeTab, setActiveTab] = useState("home");

  const nodeRef = useRef(null);
  const [closeDropDown, setCloseDropDown] = useState(true);

  // console.log(closeDropDown);

  // const logTab =(event)=>{
  //   console.log(event);

  // }
  // console.log("nav:", JSON.stringify(nameNavgan));
  // console.log("gro:", JSON.stringify(namegroup));

  const closeDropDownArrow = () => {
    setCloseDropDown((pre) => !pre);
  };

  const getNameNav = (name) => {
    setNameNavgan(name.trim());
  };

  const getNameGroup = (name) => {
    setNameGroup(name);
  };

  useEffect(() => {
    setActiveTab("profile");  
  }, []);

  useEffect(() => {
    if (nameNavgan) {
      console.log(nameNavgan);
    }
  }, [nameNavgan]);

  return (
    <>
      <Draggable nodeRef={nodeRef}>
        <div ref={nodeRef} className="drag">
          <div className="flexTopShow">
            <div className="flexItem">
              <div className="right-section">
                <FaMobileAlt />
              </div>
              <div className="left-section">
                <h5> انتخاب دستگاه </h5>
                <p>
                  دستگاه موجود <span className="float-end">۷ </span>
                </p>
              </div>
            </div>
            <div className="arrow">
              {closeDropDown ? (
                <MdKeyboardArrowDown
                  className="arrowIcone"
                  onClick={() => closeDropDownArrow()}
                />
              ) : (
                <MdKeyboardArrowUp
                  className="arrowIcone"
                  onClick={() => closeDropDownArrow()}
                />
              )}
            </div>
          </div>

          {/* change div */}
          <div id="dropDown" className={closeDropDown ? "closed" : "open"}>
            {nameNavgan || namegroup ? (
              <div className="navgan ">
                <Breadcrumb separator=">">
                  {nameNavgan && (
                    <Breadcrumb.Item>
                      <HomeOutlined onClick={() => {setNameNavgan("") ;setActiveTab("profile")}} />
                    </Breadcrumb.Item>
                  )}
                  {namegroup && (
                    <Breadcrumb.Item>
                      <HomeOutlined
                        onClick={() => {
                          setNameGroup("");setActiveTab("profile")
                        }}
                      />
                    </Breadcrumb.Item>
                  )}

                  {nameNavgan && (
                    <Breadcrumb.Item>
                      <a
                        onClick={() => {
                          setActiveTab("profile");
                          setNameNavgan("");
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <FileTextOutlined /> ناوگان
                      </a>
                    </Breadcrumb.Item>
                  )}

                  {namegroup && (
                    <Breadcrumb.Item>
                      <a
                        onClick={() => {
                          setActiveTab("home");
                          setNameGroup("");
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        <FileTextOutlined /> گروه
                      </a>
                    </Breadcrumb.Item>
                  )}

                  {nameNavgan && (
                    <Breadcrumb.Item separator={null}>
                      {nameNavgan}
                    </Breadcrumb.Item>
                  )}

                  {namegroup && (
                    <Breadcrumb.Item separator={null}>
                      {namegroup}
                    </Breadcrumb.Item>
                  )}
                </Breadcrumb>

                <div className="navganItems">
                  <div className="rightItem">
                    <div className="flexItem">
                      <div className="left-sectionn">
                        <Form.Check
                          type="checkbox"
                          id="autoSizingCheck"
                          label=" "
                          reverse
                        />
                        <div className="itemRightMargin">
                          <h6> Tracker-001 atlas </h6>
                          <p className="itemDet">
                            دقیقه پیش <span className="float-end"> 2 </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="leftItem">
                    <span className="spanItemLeft"> فعال </span>
                  </div>
                </div>

                <div className="navganItems">
                  <div className="rightItem">
                    <div className="flexItem">
                      <div className="left-sectionn">
                        <Form.Check
                          type="checkbox"
                          id="autoSizingCheck"
                          label=" "
                          reverse
                        />
                        <div className="itemRightMargin">
                          <h6> Tracker-007 Qom-Atlas </h6>
                          <p className="itemDet">
                            دقیقه پیش <span className="float-end"> 1 </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="leftItem">
                    <span className="spanItemLeft"> فعال </span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <InputGroup className="mt-3 input-group-rtl ">
                  <FormControl placeholder="جستجو کنید    " />
                  <InputGroup.Text>
                    <CiSearch />
                  </InputGroup.Text>
                </InputGroup>

                <Tabs
                  defaultActiveKey="profile"
                  id="uncontrolled-tab-example"
                  className="mb-3 mt-4 p-0"
                  activeKey={activeTab}
                  onSelect={(event) => setActiveTab(event)}
                >
                  <Tab eventKey="profile" title=" ناوگان ">
                    {dataNavgan.map((nav) => (
                      <Navgan onClick={getNameNav} key={nav.id} {...nav} />
                    ))}
                  </Tab>

                  <Tab eventKey="home" title=" گروه ">
                    {dataGroup.map((group) => (
                      <Group onClick={getNameGroup} key={group.id} {...group} />
                    ))}
                  </Tab>

                  <Tab eventKey="camp" title=" کمپین " disabled>
                    Tab content for Profile
                  </Tab>
                </Tabs>
              </div>
            )}
          </div>
          {/* end change div */}
        </div>
      </Draggable>
    </>
  );
}

{
  /* <div id="dropDown" className={closeDropDown ? "closed" : "open"}>
  
</div>; */
}
