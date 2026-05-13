import { useState } from "react";
import { Quote } from "lucide-react";

const CHAR_LIMIT = 220;

const testimonials = [
  {
    name: "Nagesh Diddi",
    role: "Shoulder Pain Recovery",
    when: "3 months ago",
    content:
      "I was dealing with chronic shoulder pain for quite some time and decided to go for physiotherapy. I'm really happy with the improvement—my pain has reduced significantly and I'm feeling much better now. Dr. Pranali Ma'am is very professional, patient, and knowledgeable. She explains the treatment well and ensures proper care throughout. Highly recommended!",
    rating: 5,
  },
  {
    name: "Riddhesh Kataria",
    role: "Patient",
    when: "6 months ago",
    content:
      "Had a great experience at Pro Nova Physiotherapy. They're very knowledgeable, patient, and focused on proper recovery, not just quick fixes. Each session was well explained and adjusted as I improved. I noticed real progress within a short time. Highly recommend for anyone looking for an experienced and caring physiotherapist.",
    rating: 5,
  },
  {
    name: "Manish Yadav",
    role: "Knee Pain Recovery",
    when: "6 months ago",
    content:
      "My dad visited Pro Nova Physiotherapy Clinic, Bibwewadi for his knee pain, and we noticed a lot of improvement in just a few sessions. Dr. is very knowledgeable, kind and professional. She explained everything clearly and provided effective treatment. We're really happy with the results and would definitely recommend this clinic to others!!!",
    rating: 5,
  },
  {
    name: "Trisha",
    role: "Neck Injury Recovery",
    when: "a year ago",
    content:
      "Excellent Care. I highly recommend Pro Nova Physiotherapy Clinic. They provided me with exceptional care and treatment for my Neck Injury. Their professionalism, expertise, and compassionate approach made my recovery process smooth and successful. Thank you.",
    rating: 5,
  },
  {
    name: "Atharva Jagtap",
    role: "Patient",
    when: "a year ago",
    content:
      "I had an amazing experience at Pro Nova. I had all the information that I need. The facilities were clean and well-maintained. Dr Pranali Choughule was exceptional, answering all my questions and providing outstanding care.",
    rating: 5,
  },
  {
    name: "Vidya Katkar",
    role: "Vestibular Neuritis Treatment",
    when: "8 months ago",
    content:
      "मला vestibular neuritis/migraine चा त्रास detect झाला आहे. त्यामुळे चक्कर येऊन माझा तोल जात होता. 15 दिवसात लक्षणीय फरक जाणवला. आता मला त्रास अगदी कमी प्रमाणात होतो आहे. मॅडमच्या therapy नुसार सेशन्स चालू आहेत. त्यांच्या मार्गदर्शनामुळे पूर्ववत सर्व कामे करण्याचा आत्मविश्वास मला मिळाला आहे. She is an excellent therapist. Thank you Mam.",
    rating: 5,
  },
  {
    name: "Shweta Rajpure",
    role: "Patient",
    when: "a year ago",
    content:
      "Pro Nova Physiotherapy Clinic is not only an excellent physiotherapist but also a friendly and supportive professional. They made me feel at ease during each session, offering encouragement and motivation throughout my recovery. I highly recommend them to anyone seeking physiotherapy services. Thank you so much.",
    rating: 5,
  },
  {
    name: "Prashant Sontakke",
    role: "Hip Pain Recovery",
    when: "9 months ago",
    content:
      "I was suffering from hip pain from long time. But after taking physiotherapy treatment from Dr. Pranali its all gone. Dr. Pranali has given me some daily exercise, I am doing it regularly. I am very happy and pain-free now. She tries to understand the issue very patiently and helps in that direction. Her friendly behaviour makes a psychological impact on patients for early recovery.",
    rating: 5,
  },
  {
    name: "Daniya",
    role: "Patient",
    when: "a year ago",
    content:
      "I had a great experience at Pro Nova Physiotherapy Clinic. Dr. Pranali really knows her job well and truly cares about her patients' recovery. Highly recommend this place for anyone seeking quality physiotherapy treatment!",
    rating: 5,
  },
  {
    name: "Sanjeev Upasani",
    role: "Paralysis Rehabilitation",
    when: "a year ago",
    content:
      "नमस्कार, मी जयश्री उपासनी. मी गेले साडेसहा वर्ष पॅरालिसिसने आजारी आहे. गेले काही महिने मी डॉक्टर प्रणालीकडून फिजिओथेरपी करत आहे, तिचा मला खूपच चांगला अनुभव आहे. ती आल्यापासून मी पलंगावर उठून बसायला लागले, बेडसेट बसायला लागले. मी एकटी पाच ते सहा मिनिटे कुणाच्याही आधाराशिवाय उभे राहू लागले आहे. तिची शिकवण्याची पद्धत खूपच चांगली आहे, ती खूपच शांतपणे शिकवते. खरंच डॉक्टर प्रणालीचे धन्यवाद.",
    rating: 5,
  },
  {
    name: "Poonam Aher",
    role: "Patient",
    when: "a year ago",
    content:
      "Dr. Pranali is fantastic! She's kind, knowledgeable, and her treatments work wonders. Highly recommend her for physiotherapy! 👍",
    rating: 5,
  },
  {
    name: "Eva",
    role: "Patient",
    when: "a year ago",
    content: "Best physiotherapist. She's kind, knowledgeable, and her treatments work.",
    rating: 5,
  },
  {
    name: "Yash Panjwani",
    role: "Patient",
    when: "a year ago",
    content: "Great clinic with advanced techniques and a patient-friendly approach.",
    rating: 5,
  },
  {
    name: "Abhijeet Gaikwad",
    role: "Patient",
    when: "a year ago",
    content: "Exceptional care and effective treatment – highly recommend!",
    rating: 4,
  },
  {
    name: "Darshana Tatar",
    role: "Patient",
    when: "a year ago",
    content: "It was a great experience.",
    rating: 5,
  },
  {
    name: "Aditi Deshpande",
    role: "Bursitis Recovery",
    when: "a month ago",
    content:
      "I have had an excellent experience with Dr. Pranali after my accident a few weeks ago. I was detected with bursitis, and recovery was supposed to be around 5 to 6 weeks. I was unable to move my arm at all, but after just one session with Dr. Pranali, I saw improvement! My muscles were more mobile and kept steadily improving with each daily session. She was thorough and hands-on throughout my treatment, checking in with my progress frequently. In just seven sessions, my shoulder and arm were back at 90% functionality. She was also incredibly encouraging and caring throughout my recovery. Along with good infrastructure, her clinic is well equipped for treatments with the capacity to accommodate multiple patients at once. I highly recommend consulting her for all your physiotherapy needs.",
    rating: 5,
  },
];

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = testimonial.content.length > CHAR_LIMIT;
  const displayed = !isLong || expanded
    ? testimonial.content
    : testimonial.content.slice(0, CHAR_LIMIT).trimEnd() + "…";

  return (
  <div className="bg-card rounded-xl md:rounded-2xl p-5 md:p-8 shadow-card h-full flex flex-col">
    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center mb-3 md:mb-4">
      <Quote className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" />
    </div>
    <div className="flex gap-0.5 md:gap-1 mb-3 md:mb-4">
      {[...Array(testimonial.rating)].map((_, i) => (
        <svg key={i} className="w-4 h-4 md:w-5 md:h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="text-sm md:text-base text-foreground mb-2 leading-relaxed flex-1">
      "{displayed}"
    </p>
    {isLong && (
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="self-start text-xs md:text-sm font-semibold text-primary hover:underline mb-4 md:mb-6"
        aria-expanded={expanded}
      >
        {expanded ? "Show less" : "Read more"}
      </button>
    )}
    {!isLong && <div className="mb-4 md:mb-6" />}
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-secondary flex items-center justify-center">
        <span className="text-base md:text-lg font-bold text-primary">
          {testimonial.name.charAt(0)}
        </span>
      </div>
      <div className="flex-1">
        <p className="font-semibold text-sm md:text-base text-foreground">{testimonial.name}</p>
        <p className="text-xs md:text-sm text-muted-foreground">{testimonial.role}</p>
        <p className="text-[10px] md:text-xs text-muted-foreground/80 mt-0.5">{testimonial.when}</p>
      </div>
    </div>
  </div>
  );
};

const Testimonials = () => {
  return (
    <section className="py-12 md:py-16 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <span className="inline-block text-primary font-semibold text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3">
            Testimonials
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
            What Our Patients Say
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Real stories from real patients who found relief and recovery at Pro Nova.
          </p>
        </div>

        {/* Scrollable grid - 3 cards per row on desktop, 1 on mobile */}
        <div
          className="overflow-x-auto pb-4"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="grid grid-flow-col auto-cols-[85vw] sm:auto-cols-[70vw] md:auto-cols-[calc(33.333%-16px)] gap-4 md:gap-6"
               style={{ gridTemplateRows: "1fr" }}
          >
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
