
export default function Home() {

    return (
        <>
            <div className="bg-violet-700 py-20 my-15 mx-1 text-center rounded-xl">


                <h1 className="font-semibold text-6xl text-white">Welcome to Student Info</h1>

                <p className="font-normel text-3xl text-white py-3">Your comprehensive student management system for tracking progress,,<br /> managing courses, and building educational excellence.</p>
                <div className=" text-center">
                    <button className="bg-white text-xl p-2 m-2 rounded-xl ">View All Students</button>
                    <br />
                    <button className="bg-white text-xl p-2 rounded-xl  hover:bg-sky-200 mx-2">Add New Students</button>
                </div>

            </div>

            <h1 className="font-semibold text-3xl text-center " >Quick Actions</h1>
            <div className="flex justify-between mx-40 mt-8">
                <section className="border p-2">
                    <p className="font-semibold text-2xl text-center py-2 my-6" >Manage Students</p>
                    <p>View, search, and manage all student records in one place.</p>
                    <div className="bg-violet-700 text-xl p-2 rounded-xl py-2 my-6 text-center  hover:bg-sky-700">View Students</div>
                </section>
                <section className="border p-2">
                    <p className="font-semibold text-2xl text-center py-2 my-6 " >Add New Student</p>
                    <p>Register new students with comprehensive profile information.</p>
                    <div className="bg-violet-700 text-xl p-2 rounded-xl py-2 my-6 text-center  hover:bg-sky-700">View Students</div>
                </section>
                <section className="border p-2">
                    <p className="font-semibold text-2xl text-center py-2 my-6 " >Course Analytics</p>
                    <p >Track course enrollment and student performance metrics.</p>
                    <div className="bg-violet-700 text-xl p-2 rounded-xl py-2 my-6 text-center  hover:bg-sky-700">View Students</div>
                </section>

            </div>



        </>
    )

}