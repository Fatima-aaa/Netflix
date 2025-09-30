import React from 'react'
import "../assets/stylesheet/profile.css"
import user1 from "../assets/user1.png";
import user2 from "../assets/user2.png";
import user3 from "../assets/user3.png";
import user4 from "../assets/user4.png";
import CirclePlus from "../assets/CirclePlus.png";

function Profile() {
  return (
    <>
    <div className="profile-wrapper">
        <div className="container-fluid px-0 profilepage">
            <div className='row profilerow1 gx-0 px-0 mx-0 justify-content-center'>
              <div className="col-auto">
                <p>Who's watching?</p>
              </div>
            </div>
            <div className='row profilerow2 gx-0 px-0 mx-0 justify-content-center mt-4'>
              <div className='col-auto d-flex justify-content-center gap-4'>
                <div className='profilecard'>
                  <div className='profilecard-up'>
                    <img src={user1} alt="Logo" className="user1" />
                  </div>
                  <div className='profilecard-down'>
                    <p>Jennifer</p>
                  </div>
                </div>
                <div className='profilecard'>
                  <div className='profilecard-up'>
                    <img src={user2} alt="Logo" className="user2" />
                  </div>
                  <div className='profilecard-down'>
                    <p>Bill</p>
                  </div>
                </div>
                <div className='profilecard'>
                  <div className='profilecard-up'>
                    <img src={user3} alt="Logo" className="user3" />
                  </div>
                  <div className='profilecard-down'>
                    <p>Alice</p>
                  </div>
                </div>
                <div className='profilecard'>
                  <div className='profilecard-up'>
                    <img src={user4} alt="Logo" className="user4" />
                  </div>
                  <div className='profilecard-down'>
                    <p>James</p>
                  </div>
                </div>
                <div className='profilecard'>
                  <div className='profilecard-up'>
                    <img src={CirclePlus} alt="Logo" className="plus" />
                  </div>
                  <div className='profilecard-down'>
                    <p>Add Profile</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='row profilerow3 gx-0 px-0 mx-0 justify-content-center mt-5'>
              <div className='col-auto'>
                <button className='usersbtn'>
                  <p>Manage Profiles</p>
                </button>
              </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default Profile