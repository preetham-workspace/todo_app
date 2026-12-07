from flask import Flask, jsonify, request , render_template

app = Flask(__name__)

tasks = []

@app.route('/', methods=['GET'])
def home():
    return render_template('index.html', tasks=tasks)
 

@app.route('/about', methods=['GET'])
def about():
    return render_template('about.html')


@app.route('/task_data', methods=['POST'])
def get_data():
    data = request.get_json()
    task=data.get('task')
    tasks.append(task)
    print(tasks)
    return jsonify({'success': True, 'message': 'Task received successfully', 'tasks': tasks})
    
if __name__ == '__main__':
    app.run(debug=True)