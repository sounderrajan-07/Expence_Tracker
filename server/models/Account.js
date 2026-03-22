import mongoose from 'mongoose';

const accountSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    name: {
      type: String,
      required: [true, 'Please add an account name'],
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['Cash', 'Bank', 'Wallet', 'Credit Card', 'Other'],
      default: 'Bank',
    },
    balance: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Account = mongoose.model('Account', accountSchema);
export default Account;
