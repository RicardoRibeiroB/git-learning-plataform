import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Users, MessageSquare, ArrowLeft, Search, Plus, Pin, TrendingUp, Clock } from "lucide-react"
import Link from "next/link"

export default function ForumPage() {
  const categories = [
    {
      id: 1,
      name: "Git Fundamentals",
      description: "Questions about basic Git concepts and commands",
      threads: 45,
      posts: 234,
      color: "bg-blue-100 text-blue-800 border-blue-200",
    },
    {
      id: 2,
      name: "GitHub Workflows",
      description: "Discussions about GitHub features and collaboration",
      threads: 32,
      posts: 187,
      color: "bg-green-100 text-green-800 border-green-200",
    },
    {
      id: 3,
      name: "Advanced Topics",
      description: "Complex Git scenarios and advanced techniques",
      threads: 18,
      posts: 95,
      color: "bg-purple-100 text-purple-800 border-purple-200",
    },
    {
      id: 4,
      name: "General Discussion",
      description: "General questions and community chat",
      threads: 67,
      posts: 312,
      color: "bg-orange-100 text-orange-800 border-orange-200",
    },
  ]

  const recentThreads = [
    {
      id: 1,
      title: "How to resolve merge conflicts effectively?",
      author: "Sarah Chen",
      authorAvatar: "SC",
      category: "Git Fundamentals",
      replies: 12,
      views: 156,
      lastActivity: "2 hours ago",
      lastUser: "Mike Johnson",
      isPinned: true,
      isHot: false,
    },
    {
      id: 2,
      title: "Best practices for commit messages",
      author: "Alex Rodriguez",
      authorAvatar: "AR",
      category: "General Discussion",
      replies: 8,
      views: 89,
      lastActivity: "4 hours ago",
      lastUser: "Emma Wilson",
      isPinned: false,
      isHot: true,
    },
    {
      id: 3,
      title: "Understanding Git rebase vs merge",
      author: "David Kim",
      authorAvatar: "DK",
      category: "Advanced Topics",
      replies: 15,
      views: 203,
      lastActivity: "6 hours ago",
      lastUser: "Lisa Park",
      isPinned: false,
      isHot: true,
    },
    {
      id: 4,
      title: "GitHub Actions for beginners",
      author: "Jennifer Lee",
      authorAvatar: "JL",
      category: "GitHub Workflows",
      replies: 6,
      views: 67,
      lastActivity: "1 day ago",
      lastUser: "Tom Brown",
      isPinned: false,
      isHot: false,
    },
    {
      id: 5,
      title: "Setting up SSH keys for GitHub",
      author: "Robert Taylor",
      authorAvatar: "RT",
      category: "GitHub Workflows",
      replies: 4,
      views: 45,
      lastActivity: "2 days ago",
      lastUser: "Anna Davis",
      isPinned: false,
      isHot: false,
    },
  ]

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
                  <Users className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-poppins font-semibold text-foreground">Community Forum</span>
              </div>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Thread
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-poppins font-bold text-foreground mb-2">Community Forum</h1>
          <p className="text-muted-foreground text-lg">
            Connect with fellow learners, ask questions, and share your Git knowledge
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Search discussions..." className="pl-10 bg-background/50" />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Categories */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-poppins">Discussion Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {categories.map((category) => (
                  <Link key={category.id} href={`/forum/category/${category.id}`}>
                    <div className="p-4 rounded-lg border border-border/50 hover:bg-accent/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-medium text-foreground">{category.name}</h3>
                            <Badge className={`text-xs border ${category.color}`} variant="outline">
                              {category.threads} threads
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{category.threads} threads</span>
                            <span>{category.posts} posts</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Recent Threads */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-poppins flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Recent Discussions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentThreads.map((thread) => (
                  <Link key={thread.id} href={`/forum/thread/${thread.id}`}>
                    <div className="p-4 rounded-lg border border-border/50 hover:bg-accent/50 transition-colors">
                      <div className="flex items-start gap-4">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src="/placeholder.svg?height=40&width=40" />
                          <AvatarFallback className="bg-primary/10 text-primary font-medium text-sm">
                            {thread.authorAvatar}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {thread.isPinned && <Pin className="w-4 h-4 text-primary" />}
                            {thread.isHot && <TrendingUp className="w-4 h-4 text-orange-500" />}
                            <h3 className="font-medium text-foreground truncate">{thread.title}</h3>
                          </div>

                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm text-muted-foreground">by {thread.author}</span>
                            <Badge variant="secondary" className="text-xs">
                              {thread.category}
                            </Badge>
                          </div>

                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MessageSquare className="w-3 h-3" />
                              {thread.replies} replies
                            </span>
                            <span>{thread.views} views</span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {thread.lastActivity}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Forum Stats */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-poppins">Forum Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">162</div>
                  <div className="text-sm text-muted-foreground">Total Threads</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">828</div>
                  <div className="text-sm text-muted-foreground">Total Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">245</div>
                  <div className="text-sm text-muted-foreground">Active Members</div>
                </div>
              </CardContent>
            </Card>

            {/* Active Users */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-poppins">Active Members</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Sarah Chen", avatar: "SC", posts: 45 },
                  { name: "Alex Rodriguez", avatar: "AR", posts: 32 },
                  { name: "David Kim", avatar: "DK", posts: 28 },
                  { name: "Jennifer Lee", avatar: "JL", posts: 24 },
                ].map((user, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" />
                      <AvatarFallback className="bg-primary/10 text-primary font-medium text-xs">
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.posts} posts</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Forum Guidelines */}
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-poppins">Forum Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Be respectful and helpful to fellow learners</p>
                <p>• Search before posting to avoid duplicates</p>
                <p>• Use clear, descriptive titles for your threads</p>
                <p>• Include relevant code examples when asking for help</p>
                <p>• Mark solved threads as resolved</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
