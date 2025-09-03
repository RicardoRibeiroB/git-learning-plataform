import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Download, Share2, ArrowLeft, Calendar, CheckCircle, Lock } from "lucide-react"
import Link from "next/link"

export default function CertificatesPage() {
  const certificates = [
    {
      id: 1,
      title: "Git Fundamentals",
      description: "Completed all lessons and passed the final assessment",
      completedDate: "March 15, 2024",
      score: 85,
      status: "earned",
      moduleProgress: 100,
      credentialId: "GF-2024-001234",
    },
    {
      id: 2,
      title: "GitHub Essentials",
      description: "Master GitHub workflows and collaboration features",
      completedDate: null,
      score: null,
      status: "in-progress",
      moduleProgress: 45,
      credentialId: null,
    },
    {
      id: 3,
      title: "Advanced Git Techniques",
      description: "Advanced Git operations and best practices",
      completedDate: null,
      score: null,
      status: "locked",
      moduleProgress: 0,
      credentialId: null,
    },
    {
      id: 4,
      title: "Git Workflows & Best Practices",
      description: "Industry-standard workflows and team collaboration",
      completedDate: null,
      score: null,
      status: "locked",
      moduleProgress: 0,
      credentialId: null,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "earned":
        return "bg-green-100 text-green-800 border-green-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "locked":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "earned":
        return <CheckCircle className="w-4 h-4" />
      case "in-progress":
        return <Award className="w-4 h-4" />
      case "locked":
        return <Lock className="w-4 h-4" />
      default:
        return <Award className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Dashboard
              </Link>
              <div className="w-px h-6 bg-border" />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-poppins font-semibold text-foreground">Certificates</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-poppins font-bold text-foreground mb-2">Your Certificates</h1>
          <p className="text-muted-foreground text-lg">
            Track your learning achievements and download your certificates
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">1</div>
              <div className="text-sm text-muted-foreground">Certificates Earned</div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">1</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">4</div>
              <div className="text-sm text-muted-foreground">Total Available</div>
            </CardContent>
          </Card>
        </div>

        {/* Certificates Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {certificates.map((certificate) => (
            <Card
              key={certificate.id}
              className="border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/90 transition-all duration-200"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl font-poppins font-semibold text-foreground">
                        {certificate.title}
                      </CardTitle>
                      <Badge className={`text-xs border ${getStatusColor(certificate.status)}`} variant="outline">
                        <span className="flex items-center gap-1">
                          {getStatusIcon(certificate.status)}
                          {certificate.status === "earned"
                            ? "Earned"
                            : certificate.status === "in-progress"
                              ? "In Progress"
                              : "Locked"}
                        </span>
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{certificate.description}</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {certificate.status === "earned" && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-green-800">Certificate Earned!</span>
                    </div>
                    <div className="text-sm text-green-700 space-y-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Completed: {certificate.completedDate}</span>
                      </div>
                      <div>Final Score: {certificate.score}%</div>
                      <div>Credential ID: {certificate.credentialId}</div>
                    </div>
                  </div>
                )}

                {certificate.status === "in-progress" && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-blue-800">Module Progress</span>
                      <span className="text-sm text-blue-700">{certificate.moduleProgress}%</span>
                    </div>
                    <div className="w-full bg-blue-100 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${certificate.moduleProgress}%` }}
                      />
                    </div>
                    <p className="text-sm text-blue-700 mt-2">
                      Complete all lessons and pass the final quiz to earn your certificate
                    </p>
                  </div>
                )}

                {certificate.status === "locked" && (
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Lock className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-800">Certificate Locked</span>
                    </div>
                    <p className="text-sm text-gray-700">Complete previous modules to unlock this certificate</p>
                  </div>
                )}

                <div className="flex items-center gap-2 pt-2">
                  {certificate.status === "earned" ? (
                    <>
                      <Link href={`/certificates/${certificate.id}`} className="flex-1">
                        <Button className="w-full">
                          <Award className="w-4 h-4 mr-2" />
                          View Certificate
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </>
                  ) : certificate.status === "in-progress" ? (
                    <Link href={`/modules/${certificate.id}`} className="flex-1">
                      <Button className="w-full">Continue Learning</Button>
                    </Link>
                  ) : (
                    <Button disabled className="w-full bg-transparent" variant="outline">
                      <Lock className="w-4 h-4 mr-2" />
                      Locked
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
