import json
import boto3

dynamodb = boto3.resource('dynamodb', region_name='ap-south-1')
table = dynamodb.Table('cloud-resume-visitors')

def lambda_handler(event, context):
    response = table.update_item(
        Key={'id': 'visitor-count'},
        UpdateExpression='ADD #v :inc',
        ExpressionAttributeNames={'#v': 'views'},
        ExpressionAttributeValues={':inc': 1},
        ReturnValues='UPDATED_NEW'
    )
    views = int(response['Attributes']['views'])
    return {
        'statusCode': 200,
        'headers': {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        },
        'body': json.dumps({'views': views})
    }