import dotenv from 'dotenv';
import path from 'path';

// Load environmental variables from .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development'
};

// Validate critical variables (though we don't have many yet)
if (isNaN(config.port)) {
  throw new Error('PORT environment variable must be a number');
}
