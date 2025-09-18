import React from "react";

const Section2 = () => {
  return (
    <section className="w-screen mx-auto pt-10 p-6  bg-blue-50">
      <h2 className="text-4xl font-bold mb-6 text-center"> Get To Know Our Experts</h2>
<p className="text-center text-gray-600 mb-10 max-w-xl mx-auto">Our expert team offers a comprehensive range Experienced team with diverse skills dedicated to our community. </p>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
<div className="bg-gray-600 rounded-lg p-6 shadow text-center group cursor-pointer overflow-hidden">
<div className="bg-gray-300 h-48 mb-4 rounded overflow-hidden">
   <img src="https://www.future-doctor.de/wp-content/uploads/2024/08/shutterstock_2480850611.jpg"
  className="w-full h-full object-cover rounded transition-transform duration-300 transform group-hover:scale-105" />
          </div>
<h3 className="font-semibold text-[20px] text-white mb-2">Dr.Narender</h3>
<p className="text-white">Sr. Heart Expert</p>
<p className="text-white mb-4">
Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inciduntnon vel rerum dolore mollitia ducimus cupiditate id repellatvoluptatibus voluptas ipsam, commodi quae excepturi quibusdam, iste, fuga sed ratione perferendis.
          </p>
<button className="mt-4 bg-gray-800 text-white rounded px-4 py-2 hover:bg-gray-700 transition">
Read More
</button>
</div>
     <div className="bg-gray-600 rounded-lg text-white p-6 shadow text-center group cursor-pointer overflow-hidden">
         <div className="bg-gray-300 h-48 mb-4 rounded overflow-hidden">
 <img  src="https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg"
             className="w-full h-full object-cover rounded transition-transform duration-300 transform group-hover:scale-105" />
          </div>
    <h3 className="font-semibold text-[20px] mb-2">Dr.Jon Singh</h3>
 <p className="mb-4">
        Sr. Botany Expert
        </p>
<p className="mb-4"> Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi animifacilis consectetur asperiores et ducimus, tempora iusto suscipit labore dolorum veritatis temporibus quos ipsam laudantium eosexercitationem officia distinctio impedit?
          </p>
    <button className="mt-4 bg-gray-800 text-white rounded px-4 py-2 hover:bg-gray-700 transition">
     Read More
</button>
        </div> 
        <div className="bg-gray-600 text-white rounded-lg p-6 shadow text-center group cursor-pointer overflow-hidden">
          <div className="bg-gray-300 h-48 mb-4 rounded overflow-hidden">
    <img
      src="https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsb2ZmaWNlMV9waG90b2dyYXBoeV9vZl9hbl9zb3V0aF9pbmRpYW5fd29tZW5fYXNfYV9kb2N0b19kMzAxMDM3Zi03MDUzLTQxNDAtYmYyZS1lZDFlYWE0YTM3NDRfMS5qcGc.jpg"
      alt="Dr. Suman"
              className="w-full h-full object-cover rounded transition-transform duration-300 transform group-hover:scale-105"
    />
          </div>
  <h3 className="font-semibold text-[20px] mb-2">Dr. Suman</h3>
  <p className="mb-4">Sr.Neuro Expert</p>
  <p className="mb-4">
Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempore,et voluptas delectus est explicabo voluptate debitis. Aliquid enimtempora us est explicabo voluptate debitisitaque. Et accusantium, molestias odit autem odio velit facilis quisquam animi!
 </p>
 <button className="mt-4 bg-gray-800 text-white rounded px-4 py-2 hover:bg-gray-700 transition">
  Read More
 </button> </div>
</div>
<h2 className="text-4xl font-bold mb-6 text-center">What We Have</h2>
<p className="text-center max-w-xl text-gray-600 mb-10 mx-auto">Our expert team offers a comprehensive range Our expert team offers a comprehensive range of services tailored to meet your needs.
</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
     <div className="bg-gray-100 rounded-lg p-6 shadow text-center">
          <h3 className="font-semibold text-lg mb-2">Emergency Department</h3>
          <p className="text-gray-600 mb-4">We're here 24/7 for all emergency cases.</p>
          <button className="bg-gray-800 text-white rounded px-4 py-2 hover:bg-gray-700 transition">Learn More </button>
    </div>

        <div className="bg-gray-100 rounded-lg p-6 shadow text-center">
          <h3 className="font-semibold text-lg mb-2">Dental Care</h3>
          <p className="text-gray-600 mb-4">Quality dental services for all ages.</p>
          <button className="bg-gray-800 text-white rounded px-4 py-2 hover:bg-gray-700 transition">
            Learn More
          </button>
        </div>

        <div className="bg-gray-100 rounded-lg p-6 shadow text-center">
          <h3 className="font-semibold text-lg mb-2">Cardiology</h3>
          <p className="text-gray-600 mb-4">Compassionate and expert heart care.</p>
          <button className="bg-gray-800 text-white rounded px-4 py-2 hover:bg-gray-700 transition">
            Learn More
          </button>
        </div>

        <div className="bg-gray-100 rounded-lg p-6 shadow text-center">
          <h3 className="font-semibold text-lg mb-2">Orthopedics</h3>
          <p className="text-gray-600 mb-4">Complete bone and joint treatment.</p>
          <button className="bg-gray-800 text-white rounded px-4 py-2 hover:bg-gray-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Section2;
