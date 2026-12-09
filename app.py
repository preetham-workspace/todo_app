from flask import Flask, jsonify, request , render_template
import pymongo
from bson import ObjectId

client=pymongo.MongoClient("mongodb://localhost:27017/")

db=client["task_database"]

tasks_collection=db["tasks"]


app = Flask(__name__)

tasks = list(tasks_collection.find())

@app.route('/', methods=['GET'])
def home():
    tasks = list(tasks_collection.find())
    return render_template('index.html', tasks=tasks)
 

@app.route('/about', methods=['GET'])
def about():
    return render_template('about.html')

@app.route('/add_task_to_db', methods=['POST', 'GET'])
def add_data():
    if request.method == 'POST':
        data = request.get_json()
        task=data.get('task')
        tasks_collection.insert_one({'task': task, 'completed': False})
        tasks=list(tasks_collection.find())
        tasks = [convert_id(task) for task in tasks]
        return jsonify({'success': True, 'message': 'Task received successfully', 'tasks': tasks})
    else:
        tasks = list(tasks_collection.find())
        tasks = [convert_id(task) for task in tasks]
        return jsonify({'success': True, 'tasks': tasks})

@app.route('/delete_task_from_db/<task_id>', methods=['DELETE'])
def delete_task(task_id):
    tasks_collection.delete_one({'_id': ObjectId(task_id)})
    tasks = list(tasks_collection.find())
    tasks = [convert_id(task) for task in tasks]
    return jsonify({'success': True, 'message': 'Task deleted successfully', 'tasks': tasks})

@app.route('/edit_task_in_db/<task_id>', methods=['PUT'])
def edit_task(task_id):
    data = request.get_json()
    task = data.get('task')
    tasks_collection.update_one({'_id': ObjectId(task_id)}, {'$set': {'task': task}})
    tasks = list(tasks_collection.find())
    tasks = [convert_id(task) for task in tasks]
    return jsonify({'success': True, 'message': 'Task updated successfully', 'tasks': tasks})

@app.route('/toggle_task_completion/<task_id>', methods=['PUT'])
def toggle_task_completion(task_id):
    task = tasks_collection.find_one({'_id': ObjectId(task_id)})
    if task:
        new_status = not task['completed']
        tasks_collection.update_one({'_id': ObjectId(task_id)}, {'$set': {'completed': new_status}})
        tasks = list(tasks_collection.find())
        tasks = [convert_id(task) for task in tasks]
        return jsonify({'success': True, 'message': 'Task completion status toggled successfully', 'tasks': tasks})
    else:
        return jsonify({'success': False, 'message': 'Task not found'}), 404




def convert_id(task):
    task['_id'] = str(task['_id'])
    return task


if __name__ == '__main__':
    app.run(debug=True)