import React from 'react'
import Siderbar from '../../Components/Siderbar'
import Breadcrumb from '../../Components/Breadcrumb'
import Dashboard from '../Dashboard'
import { Link, UNSAFE_getTurboStreamSingleFetchDataStrategy } from 'react-router-dom'

export default function AdminPage() {
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"Dashboard"}></Breadcrumb>

                <div className='container my-3'>
                    <div className='row'>
                        <div className='col-md-3'>
                            <Siderbar></Siderbar>
                        </div>
                        <div className='col-md-9'>
                            <div className='row'>
                                <h4 className='bg-dark text-light p-2 text-center'>Admin Profile</h4>
                                <div className='col-md-6'>
                                    <img src="public/assets/images/profilepic.png" alt="Image" style={{ height: "220px", width: "100%" }} />
                                </div>
                                <div className='col-md-6'>
                                    <table className='table table-bordered'>
                                        <tbody>
                                            <tr>
                                                <th>Name</th>
                                                <th>Ramkkelsh Gupta</th>
                                            </tr>
                                            <tr>
                                                <th>User Name</th>
                                                <th>Ramkalesh Gupta</th>
                                            </tr>
                                            <tr>
                                                <th>Email</th>
                                                <th>ramg71786@gmail.com</th>
                                            </tr>
                                            <tr>
                                                <th>Phone</th>
                                                <th>8108818235</th>
                                            </tr>
                                            <tr>
                                                <th>Role</th>
                                                <th>Admin</th>
                                            </tr>
                                            <tr>
                                                <th colSpan={2}>
                                                    <Link to='/myprofile' className='btn btn-primary w-100'>Edit Profile</Link>
                                                </th>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
