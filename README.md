# Cloud Resume Challenge

An AWS-hosted resume website with a serverless visitor counter backed by DynamoDB.

## Run the frontend with Amazon S3

The frontend files are in [`frontend/`](frontend/).

1. Create an S3 bucket and enable static website hosting:
   [Hosting a static website on Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
2. Configure the bucket for public static website access:
   [Setting permissions for website access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteAccessPermissionsReqd.html)
3. Upload the contents of `frontend/` to the bucket.
4. Open the bucket website endpoint:
   [Amazon S3 website endpoints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html)

Pushes to `main` automatically sync `frontend/` to S3 through [deploy.yml](.github/workflows/deploy.yml). Configure these GitHub Actions secrets:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `S3_BUCKET_NAME`

The workflow deploys to the `ap-south-1` AWS region.

## Run the visitor counter with Lambda

The Lambda function is in [`backend/lambda_function.py`](backend/lambda_function.py).

1. Create a DynamoDB table named `cloud-resume-visitors` with partition key `id`:
   [Create a DynamoDB table](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/getting-started-step-1.html)
2. Create a Lambda function using `backend/lambda_function.py`:
   [Creating a Lambda function](https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html)
3. Give the function DynamoDB write permissions and deploy it:
   [Creating IAM policies and roles for DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/iam-policy-examples.html)
4. Add an API Gateway HTTP API that invokes the Lambda function:
   [Creating an HTTP API in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api.html)
5. Enable CORS and set the API Gateway invoke URL in `COUNTER_API_URL` in [`frontend/script.js`](frontend/script.js).

The Lambda uses the `ap-south-1` region and returns JSON responses with CORS headers.
