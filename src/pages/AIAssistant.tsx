
import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Plus,
  MessageSquare,
  BookOpen,
  ClipboardList,
  Lightbulb,
  FileText,
  ArrowRight,
  Paperclip,
  Send,
  User,
  X,
} from "lucide-react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  {
    title: "Create a lesson plan",
    description: "Prepare structured learning content.",
    icon: BookOpen,
    prompt: "Help me create a lesson plan for ",
  },
  {
    title: "Generate an assessment",
    description: "Create quizzes and classroom activities.",
    icon: ClipboardList,
    prompt: "Help me generate an assessment about ",
  },
  {
    title: "Teaching strategies",
    description: "Explore effective classroom approaches.",
    icon: Lightbulb,
    prompt: "Suggest teaching strategies for ",
  },
  {
    title: "Improve learning materials",
    description: "Refine your existing teaching resources.",
    icon: FileText,
    prompt: "Help me improve my learning materials for ",
  },
];

const recentConversations = [
  "Database lesson plan",
  "Programming quiz ideas",
  "Teaching strategies",
];

export default function AIAssistant() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [activeConversation, setActiveConversation] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [messages]);

  function handleNewConversation() {
    setMessages([]);
    setPrompt("");
    setAttachment(null);
    setActiveConversation("");
  }

  function handleSuggestion(value: string) {
    setPrompt(value);
    textareaRef.current?.focus();
  }

  function handleConversation(title: string) {
    setActiveConversation(title);
    setPrompt("");
    setAttachment(null);

    setMessages([
      {
        id: 1,
        role: "user",
        content: title,
      },
      {
        id: 2,
        role: "assistant",
        content:
          "This is a sample conversation preview. Actual conversation history and AI responses will be integrated in a future development stage.",
      },
    ]);
  }

  function handleSend() {
    if (!prompt.trim() && !attachment) return;

    const content = [
      prompt.trim(),
      attachment ? `Attached file: ${attachment.name}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const timestamp = Date.now();

    setMessages((previous) => [
      ...previous,
      {
        id: timestamp,
        role: "user",
        content,
      },
      {
        id: timestamp + 1,
        role: "assistant",
        content:
          "Thank you for your request. This is a frontend preview of the AURA AI Assistant. Actual AI-generated responses will be available once AI integration is implemented.",
      },
    ]);

    setPrompt("");
    setAttachment(null);
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          AI Assistant
        </h1>

        <p className="mt-1 text-muted-foreground">
          Your intelligent teaching companion.
        </p>
      </div>

      {/* Assistant Workspace */}
      <div className="flex min-h-150 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm lg:h-180 lg:flex-row">

        {/* Conversation Sidebar */}
        <aside className="flex w-full shrink-0 flex-col border-b bg-card p-4 lg:w-64 lg:border-r lg:border-b-0">

          <button
            type="button"
            onClick={handleNewConversation}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
          >
            <Plus size={18} />
            New Conversation
          </button>

          <div className="mt-7">
            <p className="px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Recent Conversations
            </p>

            <div className="mt-3 space-y-1">
              {recentConversations.map((conversation) => (
                <button
                  type="button"
                  key={conversation}
                  onClick={() => handleConversation(conversation)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                    activeConversation === conversation
                      ? "bg-violet-100 text-violet-700"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  <MessageSquare
                    size={16}
                    className="shrink-0"
                  />

                  <span>{conversation}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar Information */}
          <div className="mt-6 rounded-xl border border-violet-100 bg-violet-50 p-4 lg:mt-auto">

            <div className="flex items-center gap-2 font-semibold text-violet-700">
              <Sparkles size={18} />
              AURA AI
            </div>

            <p className="mt-3 text-xs leading-relaxed text-violet-600">
              Designed to support teachers in lesson
              preparation and classroom management.
            </p>
          </div>
        </aside>

        {/* Main Chat Workspace */}
        <section className="flex min-h-0 min-w-0 flex-1 flex-col">

          {/* Chat Header */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b px-6 py-4">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                <Sparkles size={22} />
              </div>

              <div>
                <h2 className="font-semibold">
                  AURA Assistant
                </h2>

                <p className="text-xs text-muted-foreground">
                  AI-assisted teaching workspace
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-600">
              Preview Mode
            </span>
          </div>

          {/* Scrollable Chat Content */}
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8">

            {messages.length === 0 ? (

              /* Welcome Screen */
              <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col items-center justify-center py-6">

                <div className="mb-5 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                  <Sparkles size={32} />
                </div>

                <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
                  How can I help you teach today?
                </h2>

                <p className="mt-3 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
                  Create resources, plan lessons, and
                  explore new teaching ideas with AURA.
                </p>

                {/* Suggestion Cards */}
                <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">

                  {suggestions.map((suggestion) => {
                    const Icon = suggestion.icon;

                    return (
                      <button
                        type="button"
                        key={suggestion.title}
                        onClick={() =>
                          handleSuggestion(suggestion.prompt)
                        }
                        className="group rounded-2xl border border-violet-200 bg-violet-50/60 p-5 text-left transition hover:border-violet-400 hover:bg-violet-100/60"
                      >
                        <div className="mb-3 flex items-center justify-between">

                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                            <Icon size={20} />
                          </div>

                          <ArrowRight
                            size={17}
                            className="text-violet-500 transition group-hover:translate-x-1"
                          />
                        </div>

                        <h3 className="font-semibold">
                          {suggestion.title}
                        </h3>

                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {suggestion.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (

              /* Conversation Messages */
              <div className="mx-auto max-w-3xl space-y-6">

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start gap-3 ${
                      message.role === "user"
                        ? "flex-row-reverse"
                        : ""
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        message.role === "user"
                          ? "bg-slate-100 text-slate-600"
                          : "bg-violet-100 text-violet-600"
                      }`}
                    >
                      {message.role === "user" ? (
                        <User size={18} />
                      ) : (
                        <Sparkles size={18} />
                      )}
                    </div>

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        message.role === "user"
                          ? "bg-violet-600 text-white"
                          : "border bg-muted/40"
                      }`}
                    >
                      <p className="mb-1 text-xs font-semibold opacity-80">
                        {message.role === "user"
                          ? "You"
                          : "AURA Assistant"}
                      </p>

                      <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed">
                        {message.content}
                      </p>
                    </div>
                  </div>
                ))}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Chat Input Area */}
          <div className="shrink-0 border-t bg-card px-5 py-4">

            <div className="mx-auto max-w-3xl">

              <div className="rounded-2xl border bg-muted/40 p-4 focus-within:border-violet-400">

                {/* Selected Attachment */}
                {attachment && (
                  <div className="mb-3 flex items-center gap-2 rounded-lg border bg-card p-2 text-sm">

                    <FileText
                      size={17}
                      className="shrink-0 text-violet-600"
                    />

                    <span className="flex-1 truncate">
                      {attachment.name}
                    </span>

                    <button
                      type="button"
                      aria-label="Remove attachment"
                      onClick={() => setAttachment(null)}
                      className="rounded p-1 text-muted-foreground hover:bg-muted"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}

                <textarea
                  ref={textareaRef}
                  value={prompt}
                  onChange={(event) =>
                    setPrompt(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      !event.shiftKey &&
                      !event.nativeEvent.isComposing
                    ) {
                      event.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask AURA anything about teaching..."
                  rows={2}
                  className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />

                <div className="mt-3 flex items-center justify-between">

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.pptx,.txt,.png,.jpg,.jpeg"
                    className="hidden"
                    onChange={(event) => {
                      setAttachment(
                        event.target.files?.[0] ?? null
                      );

                      event.target.value = "";
                    }}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                    className="flex items-center gap-2 text-xs text-muted-foreground transition hover:text-violet-600"
                  >
                    <Paperclip size={19} />
                    Attach supporting files
                  </button>

                  <button
                    type="button"
                    aria-label="Send message"
                    onClick={handleSend}
                    disabled={!prompt.trim() && !attachment}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                AURA AI Assistant — Frontend Preview
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
