import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Download, Share2, ArrowLeft, Calendar, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function CertificatePage({ params }: { params: { id: string } }) {
  const certificate = {
    id: Number.parseInt(params.id),
    title: "Git Fundamentals",
    studentName: "John Doe",
    completedDate: "March 15, 2024",
    score: 85,
    credentialId: "GF-2024-001234",
    instructor: "GitLearn Academy",
    duration: "8 hours",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/certificates"
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                All Certificates
              </Link>
              <div className="w-px h-6 bg-border" />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-poppins font-semibold text-foreground">Certificate</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Certificate Display */}
        <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-2xl">
          <CardContent className="p-0">
            {/* Certificate Design */}
            <div className="relative bg-gradient-to-br from-white via-primary/5 to-primary/10 p-12 md:p-16">
              {/* Decorative Border */}
              <div className="absolute inset-4 border-2 border-primary/20 rounded-lg" />
              <div className="absolute inset-6 border border-primary/10 rounded-lg" />

              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-4xl md:text-5xl font-poppins font-bold text-primary mb-2">Certificate</h1>
                <p className="text-xl text-muted-foreground">of Completion</p>
              </div>

              {/* Content */}
              <div className="text-center space-y-6">
                <div>
                  <p className="text-lg text-muted-foreground mb-2">This is to certify that</p>
                  <h2 className="text-3xl md:text-4xl font-poppins font-bold text-foreground">
                    {certificate.studentName}
                  </h2>
                </div>

                <div>
                  <p className="text-lg text-muted-foreground mb-2">has successfully completed the course</p>
                  <h3 className="text-2xl md:text-3xl font-poppins font-semibold text-primary">{certificate.title}</h3>
                </div>

                <div className="flex flex-col md:flex-row justify-center items-center gap-8 py-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">Completion Date</span>
                    </div>
                    <p className="text-muted-foreground">{certificate.completedDate}</p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">Final Score</span>
                    </div>
                    <p className="text-muted-foreground">{certificate.score}%</p>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Award className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">Duration</span>
                    </div>
                    <p className="text-muted-foreground">{certificate.duration}</p>
                  </div>
                </div>

                {/* Signature Section */}
                <div className="pt-8 border-t border-border/20">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center">
                      <div className="w-32 h-px bg-border mb-2" />
                      <p className="text-sm font-medium text-foreground">{certificate.instructor}</p>
                      <p className="text-xs text-muted-foreground">Instructor</p>
                    </div>

                    <div className="text-center">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Award className="w-8 h-8 text-primary" />
                      </div>
                      <p className="text-sm font-medium text-foreground">GitLearn</p>
                      <p className="text-xs text-muted-foreground">Learning Platform</p>
                    </div>
                  </div>
                </div>

                {/* Credential ID */}
                <div className="pt-4">
                  <p className="text-xs text-muted-foreground">
                    Credential ID: <span className="font-mono">{certificate.credentialId}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Verify this certificate at gitlearn.com/verify</p>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-8 left-8 w-16 h-16 bg-primary/5 rounded-full" />
              <div className="absolute top-12 right-12 w-12 h-12 bg-primary/10 rounded-full" />
              <div className="absolute bottom-8 left-12 w-8 h-8 bg-primary/15 rounded-full" />
              <div className="absolute bottom-12 right-8 w-20 h-20 bg-primary/5 rounded-full" />
            </div>
          </CardContent>
        </Card>

        {/* Certificate Info */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-poppins font-semibold text-foreground mb-4">Certificate Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Course:</span>
                  <span className="font-medium text-foreground">{certificate.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Student:</span>
                  <span className="font-medium text-foreground">{certificate.studentName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Completion Date:</span>
                  <span className="font-medium text-foreground">{certificate.completedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Final Score:</span>
                  <span className="font-medium text-foreground">{certificate.score}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Credential ID:</span>
                  <span className="font-mono text-xs text-foreground">{certificate.credentialId}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-poppins font-semibold text-foreground mb-4">Share Your Achievement</h3>
              <div className="space-y-3">
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share on LinkedIn
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download as PDF
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Award className="w-4 h-4 mr-2" />
                  Add to Portfolio
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
