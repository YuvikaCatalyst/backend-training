import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [100, "Title can't be more than 100 characters"],
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    author: {
      type: String,
      required: [true, "Author is required"],
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    likes: {
      type: Number,
      min: [0, "Likes can't be negative"],
      default: 0,
    },
    slug: {
      type: String,
    },
  },
  { timestamps: true }
);

postSchema.pre("save", function () {
  this.slug = this.title.toLowerCase().replaceAll(" ", "-");
});

const Post = mongoose.model("Post", postSchema);

export default Post;
