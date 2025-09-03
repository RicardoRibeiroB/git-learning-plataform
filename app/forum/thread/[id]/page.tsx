import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Users, ArrowLeft, ThumbsUp, ThumbsDown, MessageSquare, Clock, Pin, CheckCircle, Flag } from "lucide-react"
import Link from "next/link"

export default function ThreadPage({ params }: { params: { id: string } }) {
  const thread = {
    id: Number.parseInt(params.id),
    title: "How to resolve merge conflicts effectively?",
    author: "Sarah Chen",
    authorAvatar: "SC",
    category: "Git Fundamentals",
    createdAt: "2 days ago",
    views: 156,
    replies: 12,
    isPinned: true,
    isSolved: false,
  }

  const posts = [
    {
      id: 1,
      author: "Sarah Chen",
      authorAvatar: "SC",
      authorBadge: "Student",
      content: `I'm working on a team project and we keep running into merge conflicts. I understand the basic concept, but I'm struggling with the practical steps to resolve them efficiently.

Here's what typically happens:
1. I pull the latest changes from main
2. Git tells me there are conflicts in several files
3. I open the files and see the conflict markers
4. I'm not sure which changes to keep

Could someone walk me through a systematic approach to handling this? Are there any tools that make this easier?`,
      timestamp: "2 days ago",
      likes: 8,
      dislikes: 0,
      isOriginalPost: true,
    },
    {
      id: 2,
      author: "Mike Johnson",
      authorAvatar: "MJ",
      authorBadge: "Mentor",
      content: `Great question, Sarah! Merge conflicts can be intimidating at first, but they become much easier with practice. Here's my systematic approach:

**Step 1: Understand the conflict**
- Look at the conflict markers: <<<<<<< HEAD, =======, and >>>>>>>
- The section between <<<<<<< HEAD and ======= is your current branch
- The section between ======= and >>>>>>> is the incoming changes

**Step 2: Decide what to keep**
- Sometimes you want your changes
- Sometimes you want their changes  
- Often you want a combination of both

**Step 3: Clean up**
- Remove the conflict markers
- Test your code to make sure it works
- Commit the resolved conflict

For tools, I highly recommend using VS Code's built-in merge conflict resolver or GitKraken for a visual approach.`,
      timestamp: "2 days ago",
      likes: 15,
      dislikes: 0,
      isOriginalPost: false,
    },
    {
      id: 3,
      author: "Emma Wilson",
      authorAvatar: "EW",
      authorBadge: "Student",
      content: `@Mike Johnson This is super helpful! I've been using the command line for everything, but maybe it's time to try a visual tool. 

One follow-up question: How do you handle conflicts in files you didn't even touch? Sometimes I get conflicts in files I never modified.`,
      timestamp: "1 day ago",
      likes: 3,
      dislikes: 0,
      isOriginalPost: false,
    },
    {
      id: 4,
      author: "David Kim",
      authorAvatar: "DK",
      authorBadge: "Advanced",
      content: `@Emma Wilson That usually happens when someone else modified the same lines you're working near, or when there are whitespace differences.

Here's a pro tip: Use \`git config --global core.autocrlf true\` on Windows to handle line ending differences automatically. This prevents a lot of unnecessary conflicts.

Also, try to pull and merge frequently rather than working on long-lived branches. The longer you wait, the more conflicts you'll likely encounter.`,
      timestamp: "1 day ago",
      likes: 7,
      dislikes: 0,
      isOriginalPost: false,
    },
  ]

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "Mentor":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "Advanced":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Student":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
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
                href="/forum"
                className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Forum
              </Link>
              <div className="w-px h-6 bg-border" />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-poppins font-semibold text-foreground truncate max-w-md">
                  {thread.title}
                </span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Thread Header */}
        <Card className="border-border/50 bg-card/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {thread.isPinned && <Pin className="w-4 h-4 text-primary" />}
                  {thread.isSolved && <CheckCircle className="w-4 h-4 text-green-500" />}
                  <Badge variant="outline" className="text-xs">
                    {thread.category}
                  </Badge>
                </div>
                <h1 className="text-2xl font-poppins font-bold text-foreground mb-2">{thread.title}</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>Started by {thread.author}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {thread.createdAt}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    {thread.replies} replies
                  </span>
                  <span>{thread.views} views</span>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <Flag className="w-4 h-4 mr-2" />
                Report
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Posts */}
        <div className="space-y-6">
          {posts.map((post, index) => (
            <Card key={post.id} className="border-border/50 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src="/placeholder.svg?height=48&width=48" />
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {post.authorAvatar}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium text-foreground">{post.author}</span>
                      <Badge className={`text-xs border ${getBadgeColor(post.authorBadge)}`} variant="outline">
                        {post.authorBadge}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{post.timestamp}</span>
                    </div>

                    <div className="prose prose-sm max-w-none text-foreground mb-4">
                      <div className="whitespace-pre-wrap leading-relaxed">{post.content}</div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        <ThumbsUp className="w-4 h-4 mr-1" />
                        {post.likes}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        <ThumbsDown className="w-4 h-4 mr-1" />
                        {post.dislikes}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Reply Form */}
        <Card className="border-border/50 bg-card/80 backdrop-blur-sm mt-8">
          <CardHeader>
            <h3 className="text-lg font-poppins font-semibold text-foreground">Post a Reply</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Share your thoughts, ask questions, or provide help..."
              className="min-h-32 bg-background/50"
            />
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Be respectful and helpful. Use @ to mention other users.</p>
              <Button>Post Reply</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
