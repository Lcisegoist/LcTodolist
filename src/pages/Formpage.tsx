import {
  Card,
  Divider,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Radio,
  Select,
  Checkbox,
  Button,
  Space,
  message,
} from "antd";
import { UserOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";
export default function Formpage() {
  interface formValues {
    name: string;
    email: string;
    password: string;
    gender: string;
    age: number;
    agreement: boolean;
  }
  const { RangePicker } = DatePicker;
  const { TextArea } = Input;
  const [form] = Form.useForm<formValues>();

  const validatePhone = (_: unknown, value: string) => {
    if (!value) {
      return Promise.reject(new Error("手机号不能为空"));
    }
    const re = /^1[3789]\d{9}$/;
    if (!re.test(value)) {
      return Promise.reject(new Error("请输入正确的手机号格式"));
    }
    return Promise.resolve();
  };

  const onFinish = (values: formValues) => {
    console.log("success:", values);
    message.success("提交成功！");
    //form.resetFields();
  };
  const onFinishFailed = (error: unknown) => {
    console.log("errorInfo", error);
    message.error("表单提交错误，请检查无误再次提交");
  };
  return (
    <div className="flex p-4  items-center flex-col">
      <h2 className="mb-5">用户信息表单</h2>
      <Card className="w-150">
        <Form
          form={form}
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          style={{ maxWidth: 600 }}
          layout="horizontal"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        >
          <Divider titlePlacement="center">基本信息</Divider>
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: "姓名不能为空" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: "邮箱不能为空" },
              { type: "email", message: "请输入正确的邮箱格式" },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item
            name="phone"
            label="手机号"
            rules={[{ validator: validatePhone }]}
          >
            <Input prefix={<PhoneOutlined />} placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item
            className="text-left"
            name="gender"
            label="性别"
            rules={[{ required: true, message: "性别不能为空" }]}
          >
            <Radio.Group
              options={[
                { value: "male", label: "男" },
                { value: "female", label: "女" },
                { value: "other", label: "其他" },
              ]}
            />
          </Form.Item>
          <Form.Item
            className="text-left"
            name="age"
            label="年龄"
            rules={[
              { required: true, message: "年龄不能为空" },
              {
                type: "number",
                min: 18,
                max: 100,
                message: "年龄必须在18-100以内",
              },
            ]}
          >
            <InputNumber style={{ width: 300 }} placeholder="请输入年龄" />
          </Form.Item>
          <Divider titlePlacement="center">教育经历</Divider>
          <Form.Item name="education" label="最高学历">
            <Select
              options={[
                { value: "高中", label: "高中" },
                { value: "大专", label: "大专" },
                { value: "本科", label: "本科" },
                { value: "研究生", label: "研究生" },
                { value: "博士", label: "博士" },
              ]}
            ></Select>
          </Form.Item>

          <Form.Item
            name="skills"
            label="技能"
            rules={[{ required: true, message: "请至少选择一项技能" }]}
          >
            <Select
              mode="multiple"
              placeholder="请选择技能"
              options={[
                { value: "javascript", label: "JavaScript" },
                { value: "typescript", label: "TypeScript" },
                { value: "react", label: "React" },
                { value: "vue", label: "Vue" },
                { value: "node", label: "Node.js" },
                { value: "python", label: "Python" },
              ]}
            ></Select>
          </Form.Item>

          <Form.Item
            name="ExcepedWorkingPeriod"
            className="text-left"
            label="预计工作日期"
          >
            <RangePicker className=" w-80" />
          </Form.Item>

          <Divider titlePlacement="center">其他信息</Divider>

          <Form.Item
            name="description"
            label="个人简介"
            rules={[
              { required: true, message: "请输入个人简介" },
              { min: 10, message: "个人简介长度不能小于10个字" },
            ]}
          >
            <TextArea allowClear placeholder="请输入个人简介" />
          </Form.Item>

          <Form.Item
            name="agreement"
            // className="text-left"
            valuePropName="checked"
            rules={[
              {
                validator: (_, val) =>
                  val
                    ? Promise.resolve()
                    : Promise.reject(new Error("请同意用户协议")),
              },
            ]}
          >
            <div className="flex items-center">
              <Checkbox>
                我已阅读并同意<a href="#">用户协议</a>和<a href="#">隐私政策</a>
              </Checkbox>
            </div>
          </Form.Item>

          <Form.Item>
            <Space className="ml-24">
              <Button type="primary" htmlType="submit">
                提交
              </Button>
              <Button type="default" htmlType="reset">
                重置
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
