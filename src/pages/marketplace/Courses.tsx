
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookOpen, Clock, Award, ShoppingCart, Play, ExternalLink, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

// Course interface matching database schema
interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: number;
  image_url: string;
  video_url?: string;
  youtube_playlist?: string;
  syllabus: string[];
  schedule: string;
  certification: string;
  instructor_name?: string;
  instructor_bio?: string;
  created_at: string;
  updated_at: string;
}

// Remove static data - we'll fetch from database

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
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showEnrollForm, setShowEnrollForm] = useState(false);
  const [enrollmentForm, setEnrollmentForm] = useState<EnrollmentForm>({
    name: "",
    email: "",
    paymentMethod: "upi",
    contactNumber: ""
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCourses(data || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast({
        title: "Error",
        description: "Failed to load courses. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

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

  const handleSubmitEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to enroll in courses.",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    if (!selectedCourse) return;

    try {
      const { error } = await supabase
        .from('course_enrollments')
        .insert({
          user_id: user.id,
          course_id: selectedCourse.id,
          payment_method: enrollmentForm.paymentMethod,
          amount_paid: selectedCourse.price,
        });

      if (error) throw error;

      // Create notification for successful enrollment
      await supabase
        .from('notifications')
        .insert({
          user_id: user.id,
          title: 'Course Enrollment Successful',
          message: `You've successfully enrolled in "${selectedCourse.title}". Access details will be sent to your email.`,
          type: 'success',
        });

      toast({
        title: "Enrollment Successful!",
        description: `You've enrolled in "${selectedCourse.title}". Check your email for course access details.`
      });
      
      setShowEnrollForm(false);
      setSelectedCourse(null);
    } catch (error) {
      console.error('Error enrolling in course:', error);
      toast({
        title: "Enrollment failed",
        description: "There was an error processing your enrollment. Please try again.",
        variant: "destructive",
      });
    }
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
              {loading ? (
                Array(6).fill(0).map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="aspect-video bg-muted animate-pulse" />
                    <CardContent className="p-6">
                      <div className="h-6 bg-muted rounded mb-2 animate-pulse" />
                      <div className="h-4 bg-muted rounded mb-4 animate-pulse" />
                      <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
                    </CardContent>
                  </Card>
                ))
              ) : courses.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground">No courses available at the moment.</p>
                </div>
              ) : (
                courses.map((course) => (
                <Card 
                  key={course.id} 
                  className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full flex flex-col"
                  onClick={() => handleCourseSelect(course)}
                >
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <img
                      src={course.image_url}
                      alt={course.title}
                      className="object-cover w-full h-full"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                      }}
                    />
                    <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm">
                      {course.schedule}
                    </Badge>
                    {course.video_url && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <Play className="h-12 w-12 text-white" />
                      </div>
                    )}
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
                ))
              )}
            </div>
          ) : (
            // Course detail view
            <div className="max-w-4xl mx-auto">
              {!showEnrollForm ? (
                <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
                  <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
                    <img 
                      src={selectedCourse.image_url} 
                      alt={selectedCourse.title}
                      className="object-cover w-full h-full"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                      }}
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
                          {selectedCourse.instructor_name && (
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{selectedCourse.instructor_name}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    {selectedCourse.video_url && (
                      <Button
                        className="absolute top-4 right-4"
                        size="sm"
                        onClick={() => window.open(selectedCourse.video_url, '_blank')}
                      >
                        <Play className="mr-2 h-4 w-4" />
                        Watch Intro
                      </Button>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <Tabs defaultValue="about" className="w-full">
                      <TabsList className="mb-4">
                        <TabsTrigger value="about">About</TabsTrigger>
                        <TabsTrigger value="syllabus">Course Syllabus</TabsTrigger>
                        <TabsTrigger value="certification">Certification</TabsTrigger>
                        {selectedCourse.youtube_playlist && (
                          <TabsTrigger value="videos">Videos</TabsTrigger>
                        )}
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
                        
                        {selectedCourse.instructor_name && (
                          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                            <h4 className="font-semibold mb-2">Instructor</h4>
                            <p className="font-medium">{selectedCourse.instructor_name}</p>
                            {selectedCourse.instructor_bio && (
                              <p className="text-sm text-muted-foreground mt-1">{selectedCourse.instructor_bio}</p>
                            )}
                          </div>
                        )}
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
                      
                      {selectedCourse.youtube_playlist && (
                        <TabsContent value="videos">
                          <div className="space-y-4">
                            <h3 className="text-xl font-semibold mb-4">Course Videos</h3>
                            <div className="bg-muted p-4 rounded-lg">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium">YouTube Playlist</p>
                                  <p className="text-sm text-muted-foreground">
                                    Access the complete video series for this course
                                  </p>
                                </div>
                                <Button
                                  onClick={() => window.open(selectedCourse.youtube_playlist, '_blank')}
                                  className="flex items-center gap-2"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                  Open Playlist
                                </Button>
                              </div>
                            </div>
                          </div>
                        </TabsContent>
                      )}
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
