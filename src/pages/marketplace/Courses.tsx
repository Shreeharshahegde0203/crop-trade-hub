
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Clock, Award, ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Course interface
interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: number;
  image: string;
  syllabus: string[];
  schedule: "Self-paced" | "Live";
  certification: string;
}

// Sample courses data
const coursesData: Course[] = [
  {
    id: "organic-farming",
    title: "Organic Farming Basics",
    description: "Learn the fundamentals of organic farming and sustainable agriculture practices.",
    duration: "3 months",
    price: 5000,
    image: "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad",
    syllabus: [
      "Introduction to Organic Farming",
      "Soil Health Management",
      "Natural Pest Control",
      "Crop Rotation Techniques",
      "Composting and Organic Fertilizers",
      "Certification Requirements"
    ],
    schedule: "Self-paced",
    certification: "Certificate of Completion from AgriLink Academy"
  },
  {
    id: "agritech-iot",
    title: "AgriTech & IoT in Farming",
    description: "Explore cutting-edge technologies and IoT applications in modern farming.",
    duration: "6 months",
    price: 10000,
    image: "https://images.unsplash.com/photo-1586528116493-ce4c9d733638",
    syllabus: [
      "Introduction to AgriTech",
      "IoT Sensors in Agriculture",
      "Data Collection and Analysis",
      "Smart Irrigation Systems",
      "Drones in Agriculture",
      "AI and Machine Learning Applications",
      "Implementing Tech Solutions on Your Farm"
    ],
    schedule: "Live",
    certification: "Professional Certificate in Agricultural Technology"
  },
  {
    id: "irrigation-techniques",
    title: "Smart Irrigation Techniques",
    description: "Master water-efficient irrigation methods to optimize crop yield and reduce water usage.",
    duration: "2 months",
    price: 3500,
    image: "https://images.unsplash.com/photo-1439127989242-c3749a012eac",
    syllabus: [
      "Water Management Fundamentals",
      "Drip Irrigation Systems",
      "Sprinkler System Design",
      "Soil Moisture Monitoring",
      "Weather-based Irrigation Scheduling",
      "Water Conservation Strategies"
    ],
    schedule: "Self-paced",
    certification: "Specialized Certificate in Irrigation Management"
  },
  {
    id: "crop-disease",
    title: "Crop Disease Management",
    description: "Learn to identify, prevent, and treat common crop diseases to protect your harvest.",
    duration: "4 months",
    price: 7000,
    image: "https://images.unsplash.com/photo-1514199771599-930c59b075c3",
    syllabus: [
      "Disease Identification Techniques",
      "Preventive Measures",
      "Organic Treatment Methods",
      "Chemical Controls",
      "Integrated Pest Management",
      "Case Studies and Field Applications"
    ],
    schedule: "Live",
    certification: "Expert Certificate in Plant Pathology and Management"
  },
  {
    id: "dairy-poultry",
    title: "Dairy & Poultry Management",
    description: "Comprehensive training on managing dairy and poultry operations efficiently.",
    duration: "5 months",
    price: 6500,
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694e30",
    syllabus: [
      "Dairy Farm Setup and Management",
      "Poultry Housing Systems",
      "Animal Nutrition",
      "Health Management",
      "Breeding Techniques",
      "Product Processing and Marketing",
      "Record Keeping and Financial Management"
    ],
    schedule: "Live",
    certification: "Professional Certificate in Livestock Management"
  },
  {
    id: "precision-agriculture",
    title: "Precision Agriculture",
    description: "Advanced techniques for optimizing inputs and maximizing yield through precision farming.",
    duration: "8 months",
    price: 12000,
    image: "https://images.unsplash.com/photo-1625246333195-78d73c5207fd",
    syllabus: [
      "Introduction to Precision Agriculture",
      "GPS and GIS Applications",
      "Variable Rate Technology",
      "Remote Sensing",
      "Yield Mapping",
      "Precision Irrigation",
      "Economic Analysis and ROI",
      "Future Trends in Precision Farming"
    ],
    schedule: "Live",
    certification: "Advanced Diploma in Precision Agricultural Technologies"
  }
];

// Enrollment form interface
interface EnrollmentForm {
  name: string;
  email: string;
  paymentMethod: string;
  contactNumber: string;
}

const Courses = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showEnrollForm, setShowEnrollForm] = useState(false);
  const [enrollmentForm, setEnrollmentForm] = useState<EnrollmentForm>({
    name: "",
    email: "",
    paymentMethod: "upi",
    contactNumber: ""
  });

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setShowEnrollForm(false);
  };

  const handleEnroll = () => {
    if (selectedCourse) {
      setShowEnrollForm(true);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEnrollmentForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitEnrollment = (e: React.FormEvent) => {
    e.preventDefault();
    
    // This would connect to backend in a real implementation
    toast({
      title: "Enrollment Successful!",
      description: `You've enrolled in "${selectedCourse?.title}". Check your email for course access details.`
    });
    
    setShowEnrollForm(false);
    // Navigate back to courses list
    setSelectedCourse(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto mb-10 text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Agricultural Courses
            </h1>
            <p className="text-lg text-muted-foreground">
              Enhance your farming knowledge with our expert-led courses
            </p>
          </div>

          {!selectedCourse ? (
            // Courses grid view
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {coursesData.map((course) => (
                <Card 
                  key={course.id} 
                  className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full flex flex-col"
                  onClick={() => handleCourseSelect(course)}
                >
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="object-cover w-full h-full"
                    />
                    <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm">
                      {course.schedule}
                    </Badge>
                  </div>
                  
                  <CardContent className="flex flex-col flex-grow p-6">
                    <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-2">{course.description}</p>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    
                    <div className="mt-auto pt-4 flex items-center justify-between border-t">
                      <div className="font-semibold">₹{course.price.toLocaleString()}</div>
                      <Button size="sm" variant="outline" onClick={(e) => {
                        e.stopPropagation();
                        handleCourseSelect(course);
                      }}>
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            // Course detail view
            <div className="max-w-4xl mx-auto">
              {!showEnrollForm ? (
                <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
                  <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
                    <img 
                      src={selectedCourse.image} 
                      alt={selectedCourse.title}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                      <div className="p-6 text-white">
                        <Badge className="mb-3 bg-primary">{selectedCourse.schedule}</Badge>
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">{selectedCourse.title}</h1>
                        <div className="flex items-center gap-4 text-white/90">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{selectedCourse.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Award className="h-4 w-4" />
                            <span>Certification</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <Tabs defaultValue="about" className="w-full">
                      <TabsList className="mb-4">
                        <TabsTrigger value="about">About</TabsTrigger>
                        <TabsTrigger value="syllabus">Course Syllabus</TabsTrigger>
                        <TabsTrigger value="certification">Certification</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="about" className="space-y-4">
                        <h3 className="text-xl font-semibold mb-2">Course Overview</h3>
                        <p className="text-muted-foreground">{selectedCourse.description}</p>
                        
                        <div className="flex flex-col md:flex-row md:items-center gap-4 bg-muted p-4 rounded-lg mt-4">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">Schedule</h4>
                            <p className="text-sm text-muted-foreground">
                              {selectedCourse.schedule === "Self-paced" 
                                ? "Learn at your own pace with lifetime access" 
                                : "Live classes with expert instructors"}
                            </p>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">Duration</h4>
                            <p className="text-sm text-muted-foreground">{selectedCourse.duration}</p>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">Price</h4>
                            <p className="text-xl font-bold">₹{selectedCourse.price.toLocaleString()}</p>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="syllabus">
                        <h3 className="text-xl font-semibold mb-4">What You'll Learn</h3>
                        <ul className="space-y-3">
                          {selectedCourse.syllabus.map((item, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                                <BookOpen className="h-3 w-3" />
                              </div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </TabsContent>
                      
                      <TabsContent value="certification">
                        <div className="flex flex-col items-center text-center p-6 border border-dashed rounded-lg">
                          <Award className="h-16 w-16 text-primary mb-4" />
                          <h3 className="text-xl font-semibold mb-2">Certification</h3>
                          <p className="text-muted-foreground mb-4">{selectedCourse.certification}</p>
                          <div className="text-sm text-muted-foreground max-w-md">
                            Upon successful completion of the course, you'll receive an industry-recognized certificate
                            that you can share with your professional network.
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>
                    
                    <div className="flex justify-between items-center mt-8 pt-4 border-t">
                      <Button variant="outline" onClick={() => setSelectedCourse(null)}>
                        Back to Courses
                      </Button>
                      <Button onClick={handleEnroll}>
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Enroll Now
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                // Enrollment form
                <Card>
                  <CardContent className="pt-6">
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold mb-2">Enroll in {selectedCourse.title}</h2>
                      <p className="text-muted-foreground">Complete the form below to enroll in this course</p>
                    </div>
                    
                    <form onSubmit={handleSubmitEnrollment} className="space-y-4">
                      <div className="grid gap-4">
                        <div className="grid gap-2">
                          <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={enrollmentForm.name}
                            onChange={handleFormChange}
                          />
                        </div>
                        
                        <div className="grid gap-2">
                          <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={enrollmentForm.email}
                            onChange={handleFormChange}
                          />
                        </div>
                        
                        <div className="grid gap-2">
                          <label htmlFor="contactNumber" className="text-sm font-medium">Contact Number</label>
                          <input
                            id="contactNumber"
                            name="contactNumber"
                            type="tel"
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={enrollmentForm.contactNumber}
                            onChange={handleFormChange}
                          />
                        </div>
                        
                        <div className="grid gap-2">
                          <label htmlFor="paymentMethod" className="text-sm font-medium">Payment Method</label>
                          <select
                            id="paymentMethod"
                            name="paymentMethod"
                            required
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={enrollmentForm.paymentMethod}
                            onChange={handleFormChange}
                          >
                            <option value="upi">UPI</option>
                            <option value="card">Credit/Debit Card</option>
                            <option value="netbanking">Net Banking</option>
                            <option value="emi">EMI</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="bg-muted p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Course Fee</span>
                          <span>₹{selectedCourse.price.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">Tax (18% GST)</span>
                          <span>₹{Math.round(selectedCourse.price * 0.18).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center font-bold pt-2 border-t">
                          <span>Total</span>
                          <span>₹{Math.round(selectedCourse.price * 1.18).toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center pt-4">
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={() => setShowEnrollForm(false)}
                        >
                          Back
                        </Button>
                        <Button type="submit">
                          Complete Enrollment
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Courses;
